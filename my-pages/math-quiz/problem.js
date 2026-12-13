// かんたん（5問）
const easy_problem = [
  "1 + 1 = ?",
  "12! の値は？",
  "1時間は何分？",
  "三角形の内角の和は何度？",
  "2の5乗（2^5）は？"
];
const easy_answer = [
  "2",
  "479001600",
  "60",
  "180",
  "32"
];
const easy_explanation = [
  "普通に1+1を計算すればいいだけ！",
  "12×11×10×...×1 を計算すると 479001600 になります（※元の「958003200」は12!の2倍でした！）",
  "1時間は60分です。",
  "どんな三角形でも内角をすべて足すと180度になります。",
  "2×2×2×2×2 = 32 です。"
];

// ふつう（5問）
const normal_problem = [
  "3 + 5 × 2 = ?",
  "1日は何秒？",
  "素数の中で一番小さい数は？",
  "1から10まで全部足すといくつ？",
  "円周率の小数第3位までの数字は？（3.〇〇〇）"
];
const normal_answer = [
  "13",
  "86400",
  "2",
  "55",
  "3.141"
];
const normal_explanation = [
  "掛け算を先に計算するので、3 + 10 = 13 になります。",
  "60秒 × 60分 × 24時間 = 86400秒です。",
  "1は素数に含まれないため、一番小さい素数は 2 です。",
  "(1+10)×10÷2 = 55 です。",
  "円周率は 3.141592... と続きます。"
];

// 難しい（5問）
const hard_problem = [
  "2の10乗（2^10）は？",
  "1から100まで全部足すといくつ？",
  "フィボナッチ数列：1, 1, 2, 3, 5, 8, 13, 次は？",
  "6!（6の階乗）は？",
  "素数で「2桁の中で一番大きい数」は？"
];
const hard_answer = [
  "1024",
  "5050",
  "21",
  "720",
  "97"
];
const hard_explanation = [
  "コンピュータの世界でもよく出てくる 1024（1K）です。",
  "(1+100)×100÷2 = 5050 です。",
  "前の2つの数字を足していく数列なので、8 + 13 = 21 です。",
  "6×5×4×3×2×1 = 720 です。",
  "99は9の倍数、98は偶数なので、最大の2桁の素数は 97 です。"
];
//↑問題文はAI
let problem_number = 0;
let problem_probability
let easy_num = 0
let normal_num = 0
let hard_num = 0
hide("correct_answer_check",true)
function problem_start() {
    document.getElementById("question_input").value = ""
    if (problem <= problem_number) {
        result()
        return;
    }
    problem_number++
    hide("problem_menu",false)
    hide("correct_answer_check", true)
    if (difficulty === "すべて") {
        all = true;
    }
    if (all === true) {
        const diff_select = Math.floor(Math.random() * 3)
        if (diff_select === 0) {
            difficulty = "かんたん"
            easy_num++
        } else if (diff_select === 1) {
            difficulty = "ふつう"
            normal_num++
        } else if (diff_select === 2) {
            difficulty = "難しい"
            hard_num++
        }
        if (difficulty === "かんたん") {
        problem_probability = Math.floor(Math.random() * easy_problem.length)
        retext("question_text",easy_problem[problem_probability])
    } else if (difficulty === "ふつう") {
        problem_probability = Math.floor(Math.random() * normal_problem.length)
        retext("question_text",normal_problem[problem_probability])
    } else if (difficulty === "難しい") {
        problem_probability = Math.floor(Math.random() * hard_problem.length)
        retext("question_text",hard_problem[problem_probability])
    }
    }
    if (difficulty === "かんたん") {
        problem_probability = Math.floor(Math.random() * easy_problem.length)
        retext("question_text",easy_problem[problem_probability])
    } else if (difficulty === "ふつう") {
        problem_probability = Math.floor(Math.random() * normal_problem.length)
        retext("question_text",normal_problem[problem_probability])
    } else if (difficulty === "難しい") {
        problem_probability = Math.floor(Math.random() * hard_problem.length)
        retext("question_text",hard_problem[problem_probability])
    }
    //constを使わない理由 : 下のanswer_sendの定義でエラーが起こるため
    retext("question_num",`Q.${problem_number}`)
    }
function answer_send() {
    const answer = document.getElementById("question_input").value
    if (answer === "") {
        document.getElementById("failed_text_problem").textContent = "回答を記入して下さい。"
        return;
    } else {
    hide("problem_menu",true)
    hide("correct_answer_check",false)
    if (problem <= problem_number) {
        hide("end_btns",false)
        hide("next_btn",true)
    } else {
        hide("end_btns",true)
        hide("next_btn",false)
    }
    if (difficulty === "かんたん") {
        if (answer === easy_answer[problem_probability]) {
        retext("correct_text","正解！！")
        retext("answer_text",`正解は"${easy_answer[problem_probability]}"です！`)
        retext("explanation_text",easy_explanation[problem_probability])
        correct++
    } else {
        retext("correct_text","不正解...")
        retext("answer_text",`正解は"${easy_answer[problem_probability]}"です。`)
        retext("explanation_text",easy_explanation[problem_probability])
        incorrect_num++
    }
    } else if (difficulty === "ふつう") {
        if (answer === normal_answer[problem_probability]) {
        retext("correct_text","正解！！")
        retext("answer_text",`正解は"${normal_answer[problem_probability]}"です！`)
        retext("explanation_text",normal_explanation[problem_probability])
        correct++
    } else {
        retext("correct_text","不正解...")
        retext("answer_text",`正解は"${normal_answer[problem_probability]}"です。`)
        retext("explanation_text",normal_explanation[problem_probability])
        incorrect_num++
    }
    } else if (difficulty === "難しい") {
        if (answer === hard_answer[problem_probability]) {
        retext("correct_text","正解！！")
        retext("answer_text",`正解は"${hard_answer[problem_probability]}"です！`)
        retext("explanation_text",hard_explanation[problem_probability])
        correct++
    } else {
        retext("correct_text","不正解...")
        retext("answer_text",`正解は"${easy_answer[problem_probability]}"です。`)
        retext("explanation_text",hard_explanation[problem_probability])
        incorrect_num++
    }
    }
}
}
//Enter で送信