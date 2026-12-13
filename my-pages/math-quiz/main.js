let difficulty = "すべて"
let problem
let all = false;
let no_select_menu
let end_check1234 = false;
let incorrect_num = 0
let correct = 0
hide("problem_menu",true)
hide("exit_check",true)
hide("result_menu",true)
hide("all_div",true)
hide("end_btns",true)
hide("next_btn",true)
function set_diff(diff_id) {
    difficulty = diff_id
    retext("now_diff_text",`現在の難易度 : ${difficulty}`)
}
function retext(id,text) {
    document.getElementById(id).textContent = text
}
function start() {
    const problem_value = document.getElementById("problem_num").value
    problem = problem_value
    if (problem.includes("-")) {
        retext("start_log","エラー : 数字に-が含まれています。")
        return;
    }
    hide("start_menu",true)
    problem_start()
    end_check1234 = false;
}
function hide(id,or) {
    document.querySelector("." + id).hidden = or;
}
function end(dotti) {
    if (dotti === "途中_check") {
        hide("exit_check",false)
        hide("correct_answer_check",true)
        hide("problem_menu",true)
        no_select_menu = "チェック"
    } else if (dotti === "途中_question") {
        hide("exit_check",false)
        hide("correct_answer_check",true)
        hide("problem_menu",true)
        no_select_menu = "問題"
    }
}
function end_check(yesorno) {
    console.log(all)
    if (yesorno === "はい") {
        result()
    } else if (yesorno === "いいえ") {
        hide("exit_check",true)
        if (no_select_menu === "チェック") {
            hide("correct_answer_check",false)
        } else {
            hide("problem_menu",false)
        }
    }
}
function result() {
    end_check1234 = true;
    console.log(end_check1234)
    if (all === true) {
        document.querySelector(".all_div").hidden = false;
        retext("all_easy_text",`かんたん : ${easy_num}回`)
        retext("all_normal_text",`ふつう : ${normal_num}回`)
        retext("all_hard_text",`難しい : ${hard_num}回`)
        retext("problem_number",`${problem}問中`)
        retext("problem_correct",`${correct}問正解`)
        retext("problem_incorrect",`${incorrect_num}問不正解`)
    }
    hide("exit_check",true)
    hide("result_menu",false)
    hide("correct_answer_check",true)
    hide("problem_menu",true)
}

function retry(idsa) {
    if (idsa === "menu") {
        hide("problem_menu",true)
        hide("exit_check",true)
        hide("result_menu",true)
        hide("all_div",true)
        hide("end_btns",true)
        hide("next_btn",true)
        hide("start_menu",false)
    } else if (idsa === "retry") {
        hide("result_menu",true)
        all = false;
        easy_num = 0
        normal_num = 0
        hard_num = 0
        problem_number = 0;
        problem_start()
    }
}

const answerInput = document.getElementById("question_input");
const answerBtn = document.getElementById("answer_send_btn");

answerInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) {
    answer_send()
  }
});