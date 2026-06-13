// ek promise banao "loginPromise"
// ek variable — password = "abc123"
// agar password === "abc123" → resolve "Login successful! "
// warna → reject "Wrong password! "
// async function se result dikhao
let loginPromise = new Promise((resolve,reject)=>{
    let password = "abc123"
    if (password ==="abc123"){
        resolve("Login successfull");
    }else{
        reject("Wrong password");
    }
});
async function getResult(){
    try{
        let result = await loginPromise;
        console.log(result);
    } catch(err){
        console.log(err);
    }
}
getResult()

// examResult promise banao
// marks = 75
// 50 se zyada → "Pass ho gaye!"
// warna → "Fail ho gaye!"
// async function se result dikhao

let examResult = new Promise((resolve, reject) => {
    let marks = 75;
    if(marks >= 50) {
        resolve("Pass ho gaye! 🎉");
    } else {
        reject("Fail ho gaye! 😢");
    }
});

async function getResult() {
    try {
        let result = await examResult;
        console.log(result);
    } catch(err) {
        console.log(err);
    }
}

getResult();