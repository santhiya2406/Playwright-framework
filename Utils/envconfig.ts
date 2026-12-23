// export const BASE_URL = "https://practicesoftwaretesting.com/"

const ENV_URL = {
    "qa" : "https://practicesoftwaretesting.com/",
    "Staging" : "https://practicesoftwaretesting.com/",
    "Prod" : "https://practicesoftwaretesting.com/"
}

const ENV = process.env.ENV || "Prod";
export const BASE_URL = (ENV_URL as any)[ENV]

// console.log("Selected Environment:", ENV);
// console.log("Selected URL:", BASE_URL);