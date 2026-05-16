const axiosLib = require("axios");

async function generateAccessToken() {

    try {

        const tokenResponse = await axiosLib.post(
            "http://4.224.186.213/evaluation-service/auth",

            {
                email: "priya.22mis7132@vitapstudent.ac.in",
                name: "priya ranjani",
                rollNo: "22MIS7132",
                accessCode: "SfFuWg",
                clientID: "4332680e-a03b-402e-9e9f-c1116a5c0dcf",
                clientSecret: "AFMVCGkSHEUHupWk"
            }
        );

        console.log(tokenResponse.data);

    } catch (err) {

        if (err.response) {
            console.log(err.response.data);
        } else {
            console.log(err.message);
        }
    }
}

generateAccessToken();