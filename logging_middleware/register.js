const axiosLib = require("axios");

async function registerCandidate() {

    try {

        const responseData = await axiosLib.post(
            "http://4.224.186.213/evaluation-service/register",

            {
                email: "priya.22mis7132@vitapstudent.ac.in",
                name: "Priya Ranjani",
                mobileNo: "8341142242",
                githubUsername: "Priyamamidishetti",
                rollNo: "22MIS7132",
                accessCode: "SfFuWg"
            }
        );

        console.log(responseData.data);

    } catch (err) {

        if (err.response) {
            console.log(err.response.data);
        } else {
            console.log(err.message);
        }
    }
}

registerCandidate();