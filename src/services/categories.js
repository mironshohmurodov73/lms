import pool from "../config/db.js";
import { ConflictError, InternalServerError, NotFoundError } from "../utils/error.js";
class CategoryServices {
    async createCategory(req,next) {
        try {
            const { name } = req.body
            const excistCategory = await pool.query('select * from categories where name=$1', [name])
            if (excistCategory.rows.length) {
                return next(new ConflictError(409, 'Categories already founded with this name! 🔍'))
            }
            await pool.query('insert into categories(name) values($1)', [name])
            return {
                status: 201,
                message: 'Category created! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getCategories(req, next) {
        try {
            let categories = await pool.query('select * from categories')
            if (!categories.rows.length) {
                return next(new NotFoundError(404, 'Categories not found! 🔍'))
            }
            return {
                status: 200,
                data: categories.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateCategory(req, next) {
        try {
            const { id } = req.params
            const { name } = req.body
            await pool.query('update categories set name=$1 where id=$2', [name, id])
            return {
                status: 200,
                message: 'Category name updated! ✅'
            } 
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteCategory(req, next) {
        try {
            const { id } = req.params
            await pool.query('delete from categories where id=$1', [id])
            return {
                status: 200,
                message: 'Category deleted! ✅'
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const categoryServices = new CategoryServices()

export default categoryServices