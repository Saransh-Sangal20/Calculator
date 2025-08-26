let string = "";
let isEval = false;
let arr = document.getElementsByTagName("button");
for (let i=0; i<arr.length; i++) {
    arr[i].addEventListener("click", function(e) {
        let target = e.target;
        let value = target.innerHTML;
        if (value=="C") {
            string = "";
            document.getElementsByTagName("input")[0].value = string;
        }
        else if (value=="=") {
            try {
                string = eval(string);
                document.getElementsByTagName("input")[0].value = string;
                isEval = true;
            }
            catch {  // no need of 'e' error object
                string = "Error";
                document.getElementsByTagName("input")[0].value = string;
                isEval = true;
            }
        }
        else {
            if (isEval==true) {
                string = "";
                string = string + value;
                document.getElementsByTagName("input")[0].value = string;
                isEval = false;
            }
            else {
                string = string + value;
                document.getElementsByTagName("input")[0].value = string;
            }
        }
    })
}