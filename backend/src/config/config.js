import dotenv from 'dotenv';

dotenv.config();

const config = {
    mongo_uri : process.env.mongo_uri
}

export default config