const axiosLib = require("axios");

const authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcml5YS4yMm1pczcxMzJAdml0YXBzdHVkZW50LmFjLmluIiwiZXhwIjoxNzc4OTI3MzgzLCJpYXQiOjE3Nzg5MjY0ODMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1ZWFmZWJiOS1mMmRkLTQ1OTUtOTViYy1jYmQ3NWZhOGE1ZDkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwcml5YSByYW5qYW5pIiwic3ViIjoiNDMzMjY4MGUtYTAzYi00MDJlLTllOWYtYzExMTZhNWMwZGNmIn0sImVtYWlsIjoicHJpeWEuMjJtaXM3MTMyQHZpdGFwc3R1ZGVudC5hYy5pbiIsIm5hbWUiOiJwcml5YSByYW5qYW5pIiwicm9sbE5vIjoiMjJtaXM3MTMyIiwiYWNjZXNzQ29kZSI6IlNmRnVXZyIsImNsaWVudElEIjoiNDMzMjY4MGUtYTAzYi00MDJlLTllOWYtYzExMTZhNWMwZGNmIiwiY2xpZW50U2VjcmV0IjoiQUZNVkNHa1NIRVVIdXBXayJ9.laxDXcEW-KqwjXGI11A7NzOGLVvhtzM2qw87tZ-40xY";

async function createLog(appStack, logType, moduleName, logText) {

    try {

        const apiResult = await axiosLib.post(
            "http://4.224.186.213/evaluation-service/logs",

            {
                stack: appStack,
                level: logType,
                package: moduleName,
                message: logText
            },

            {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Log Sent Successfully");
        console.log(apiResult.data);

    } catch (err) {

        console.log("Logging Failed");

        if (err.response) {
            console.log(err.response.data);
        } else {
            console.log(err.message);
        }
    }
}

createLog(
    "backend",
    "error",
    "handler",
    "Boolean value expected but string received"
);