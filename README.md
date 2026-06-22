# JOBSEEKER
## STEP BY STEP TO CREATE PROJECT
Install class-validator & class-transformer to make a request validation.
```bash
npm install class-validator class-transformer
```
set up prisma
install dependency of prisma
```bash
npm install prisma @prisma/client 
```
initialize prisma 
```bash
npx prisma init --datasource-provider mysql                    `--datasource-provider mysql = jika menggunakan sql`
```
set up database connection
```bash
DATABASE_URL="mysql://root@localhost:3306/jobseeker"
```
set up structure database in schema.prisma
migration to database
```bash
npx prisma migrain dev
```
generate modul & service prisma
```bash
npx nest g module prisma
npx nest g service prisma
```
create company resource
```bash
npx nest g  resource company
```
hash password
```bash
npm i bcrypt
npm i -D  @types/bcrypt
```
create module & service bycypt
```bash
npx nest g module bcrypt
npx nest g service bcrypt
```


















































































































## authentikasi & authorization
```bash
npm install @nestjs/jwt @nestjs/passport @nestjs/config passport-jwt passport @types/passport-jwt @types/passport
```

Create "auth" resource
```bash
```

Create file "jwt-strategy.ts" inside "helper" folder

Create new folder "helper" inside src


### CONFIG CLOUDINARY
Get creadential from cloudinary and store in env

install dependency for cloudinary
```bash
npm install cloudinary multer multer-storage-cloudinary @types/multer
```

Create Module and service "cloudinary"
```bash
npx nest g module service cloudinary
```

Create Configuration of cloudinary(look at file cloudinary.config.ts that located at helper)

configuration cloudinary service(look at file cloudinary.service.ts)
dont forget to export cloudinaryservice at its module(look at file cloudinary.module.ts)

Create resources portofolio
```bash
npx nest g resource portofolio
```
