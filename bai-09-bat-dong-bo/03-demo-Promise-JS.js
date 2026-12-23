async function fillText(locator, value) {
    await page.locator(locator).fill(value);
}

const myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Thành công!");
    } else {
        reject("Thất bại!");
    }
});

console.log("===================")

function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Hello JavaScript");
        }, 2000);
    });
}

async function main() {
    const result = await getData();

    console.log(result);
}

main();

console.log("===================")

//Trong TypeScript mới cần gắn Promise<> vào
//JavaScript thì không có

// async function fillText(locator, value): Promise<void> {
//     await page.locator(locator).fill(value);
// }