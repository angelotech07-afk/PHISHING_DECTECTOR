function checkURL(){

let url = document.getElementById("url").value.toLowerCase();
let score = 0;

// Rule 1: HTTPS check
if(!url.startsWith("https")){
    score++;
}

// Rule 2: IP address check
let ipPattern = /\d+\.\d+\.\d+\.\d+/;
if(ipPattern.test(url)){
    score++;
}

// Rule 3: Suspicious keywords
let words = ["login","verify","update","bank","secure","account"];

for(let word of words){
    if(url.includes(word)){
        score++;
    }
}

// Rule 4: Length check
if(url.length > 50){
    score++;
}

// Result
let result = document.getElementById("result");

if(score >= 3){
    result.innerText = "⚠️ Phishing Website";
    result.className = "text-red-500 text-center mt-4 font-bold";
}
else{
    result.innerText = "✅ Safe Website";
    result.className = "text-green-500 text-center mt-4 font-bold";
}

}