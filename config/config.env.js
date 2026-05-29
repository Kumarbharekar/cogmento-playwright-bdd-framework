const path = require('path');
const dotenv = require('dotenv');

//Capture Environment Name.
const envName = process.env.TEST_ENV || 'qa';


const envFile = path.resolve(__dirname,  `./env/${envName}.env`);

dotenv.config({path : envFile});

module.exports =
{
    baseURL : process.env.BASE_URL,
    uname : process.env.UNAME,
    password : process.env.PASSWORD
}





