import dotenv from 'dotenv'

const environment = process.env.NODE_ENV || 'qa';  //QA environment
// ENV = staging
dotenv.config({ path: `.env.${environment}` }); 

export const config = {
    baseUrl: process.env.BASE_URL 

};

const devenv = process.env.NODE_ENV || 'dev';    //DEV environment

dotenv.config({path: `.env.${devenv}`});

export const configuration = {
    baseUrl: process.env.BASE_URL,
    userName: process.env.USERNAME2,
    passWord: process.env.PASSWORD2

};