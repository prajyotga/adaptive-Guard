
import "dotenv/config";
import axios from "axios";


const API_URL =
    process.env.API_URL || "http://localhost:5000/api/test";

    console.log(process.env.API_KEY);

const API_KEY = process.env.API_KEY;

const sleep = (ms: number) =>
    new Promise(resolve => setTimeout(resolve, ms));

const sendRequest = async (requestNumber: number) => {
    try {
        const response = await axios.get(API_URL, {
            headers: {
                "x-api-key": API_KEY
            },
            timeout: 10000
        });

        console.log(
            `[${requestNumber}] ALLOWED | HTTP ${response.status} | ${response.data.message}`
        );
    } catch (error: any) {
        if (error.response) {
            console.log(
                `[${requestNumber}] HTTP ${error.response.status}`
            );
            console.log("Response:", error.response.data);
        } else {
            console.log(
                `[${requestNumber}] Connection error: ${error.message}`
            );
        }
    }
};

const run = async () => {
    if (!API_KEY) {
        console.error("Missing API_KEY in simulator/.env");
        return;
    }

    console.log("Starting normal traffic simulation...");

    for (let i = 1; i <= 10; i++) {
        await sendRequest(i);
        await sleep(3000);
    }

    console.log("Normal traffic simulation completed.");
};

run();