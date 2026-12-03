create database n8_lms


create table admins(
	id serial primary key,
	fullname varchar(60) not null,
	phone varchar(12) unique not null,
	password text not null,
	photo text default('/uploads/photo.jpg'),
	status varchar(20) default('active'),
	created_at date default(current_date)
)


create table teachers(
	id serial primary key,
	fullname varchar(60) not null,
	phone varchar(12) unique not null,
	password text not null,
	photo text default('/uploads/photo.jpg'),
	experience varchar(20),
	job varchar(40),
	site text,
	description text,
	facebook text,
	telegram text,
	linked_in text,
	instagram text,
	git_hub text,
	status varchar(20) default('active'),
	created_at date default(current_date)
)

create table assistents (
	id serial primary key,
	fullname varchar(40) not null,
	phone varchar(12) not null,
	password text not null,
	photo text,
	course_id int references courses(id),
	status varchar(20) default('active'),
	created_at date default(current_date)
)


create table courses(
	id serial primary key,
	banner text not null,
	intro_video text,
	name varchar(60) not null,
	description text not null,
	level varchar(20) check ( level in ('beginner', 'intermediate', 'advanced')) not null,
	cost int not null,
	category_id int references categories(id),
	created_at date default(current_date),
	status varchar(20) default('active')
)
