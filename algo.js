let input = prompt("Enter words separated by spaces:");

let words = input.split(" ");


function getArticle(word) {
  let firstLetter = word[0].toLowerCase();

  if (
    firstLetter === "a" ||
    firstLetter === "e" ||
    firstLetter === "i" ||
    firstLetter === "o" ||
    firstLetter === "u"
  ) {
    return "an";
  } else {
    return "a";
  }
}

let result = "";
for (let i = 0; i < words.length; i++) {
  let item = getArticle(words[i]) + " " + words[i];

  if (i === words.length - 1) {
    result += "and " + item + ".";
  } else {
    result += item + ", ";
  }
}

console.log(result);
alert(result);