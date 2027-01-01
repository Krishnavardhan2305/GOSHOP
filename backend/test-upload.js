import "dotenv/config";

const { username, password, hostname } = new URL(process.env.CLOUDINARY_URL);

const form = new FormData();
form.append("file", "https://res.cloudinary.com/demo/image/upload/sample.jpg");

const res = await fetch(
  `https://api.cloudinary.com/v1_1/${hostname}/image/upload`,
  {
    method: "POST",
    headers: {
      Authorization:
        "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
    },
    body: form,
  }
);

console.log("Status:", res.status);
console.log("Reason:", res.headers.get("x-cld-error"));
console.log("Body:", await res.text());