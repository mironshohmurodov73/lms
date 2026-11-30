import pool from "../config/db.js";
class CategoryServices {
    async createCategory(req) {
        const { name } = req.body
        const excistCategory = await pool.query('select * from categories where name=$1', [name])
        if (excistCategory.rows.length) {
            return {
                status: 409,
                message: 'Category name already excisted!'
            }
        }
        await pool.query('insert into categories(name) values($1)', [name])
        return {
            status: 201,
            message: 'Category created!'
        }
    }

    async getCategories() {
        let categories = await pool.query('select * from categories')
        if (!categories.rows.length) {
            return {
                status: 200,
                message: 'Categories is empty!'
            }
        }
        return {
            status: 200,
            data: categories.rows
        }
    }

    async updateCategory(req) {
        const { id } = req.params
        const { name } = req.body
        await pool.query('update categories set name=$1 where id=$2', [name, id])
        return {
            status: 200,
            message: 'Category name updated!'
        } 
    }

    async deleteCategory(req) {
        const { id } = req.params
        await pool.query('delete from categories where id=$1', [id])
        return {
            status: 200,
            message: 'Category deleted!'
        }
    }
}

const categoryServices = new CategoryServices()

export default categoryServices