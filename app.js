const questions = [
  {
    text: "Khi có thời gian rảnh, bạn thường thích làm gì nhất?",
    choices: ["Tìm hiểu máy tính, công nghệ", "Kinh doanh, tổ chức hoạt động", "Đọc, viết, học ngoại ngữ", "Vẽ, thiết kế, sáng tạo", "Tìm hiểu con người và sức khỏe", "Lắp ráp, chế tạo, sửa chữa"]
  },
  {
    text: "Nhóm môn học nào khiến bạn cảm thấy hứng thú hoặc tự tin hơn?",
    choices: ["Toán, Tin học, Vật lí", "Toán, Kinh tế, Địa lí", "Ngữ văn, Ngoại ngữ, Lịch sử", "Mĩ thuật, Công nghệ", "Sinh học, Hóa học", "Vật lí, Công nghệ, Toán"]
  },
  {
    text: "Bạn thấy điểm mạnh nổi bật của mình là gì?",
    choices: ["Tư duy logic, giải quyết vấn đề", "Giao tiếp, thuyết phục, lãnh đạo", "Diễn đạt, ngôn ngữ, viết lách", "Sáng tạo, cảm nhận hình ảnh", "Kiên nhẫn, quan tâm, hỗ trợ người khác", "Thực hành, phân tích kỹ thuật"]
  },
  {
    text: "Bạn thích môi trường làm việc như thế nào?",
    choices: ["Làm việc với máy tính và dữ liệu", "Năng động, gặp gỡ nhiều người", "Sử dụng ngôn ngữ và truyền thông", "Tự do sáng tạo", "Giúp đỡ và chăm sóc mọi người", "Làm việc với máy móc, thiết bị"]
  },
  {
    text: "Điều gì quan trọng nhất khi bạn chọn nghề?",
    choices: ["Cơ hội phát triển và học hỏi", "Thu nhập và cơ hội thăng tiến", "Được làm điều mình yêu thích", "Có thể sáng tạo và thể hiện bản thân", "Có ích cho cộng đồng", "Công việc ổn định, ứng dụng thực tế"]
  }
];

const groups = [
  { name: "Công nghệ thông tin", keywords: ["công nghệ", "máy tính", "logic", "dữ liệu", "tin học", "phát triển"], desc: "Có thể tìm hiểu khoa học máy tính, phát triển phần mềm, an toàn thông tin hoặc phân tích dữ liệu." },
  { name: "Kinh doanh và quản lý", keywords: ["kinh doanh", "tổ chức", "giao tiếp", "thuyết phục", "lãnh đạo", "thu nhập", "thăng tiến"], desc: "Có thể tìm hiểu quản trị kinh doanh, marketing, thương mại điện tử hoặc quản trị nhân lực." },
  { name: "Ngôn ngữ và truyền thông", keywords: ["ngôn ngữ", "ngoại ngữ", "viết", "diễn đạt", "truyền thông", "lịch sử"], desc: "Có thể tìm hiểu ngôn ngữ Anh, quan hệ công chúng, báo chí, truyền thông đa phương tiện hoặc biên - phiên dịch." },
  { name: "Thiết kế và sáng tạo", keywords: ["thiết kế", "sáng tạo", "hình ảnh", "mĩ thuật", "nghệ thuật"], desc: "Có thể tìm hiểu thiết kế đồ họa, thiết kế đa phương tiện, thiết kế sản phẩm hoặc mỹ thuật ứng dụng." },
  { name: "Sức khỏe và khoa học sự sống", keywords: ["sức khỏe", "sinh học", "hóa học", "chăm sóc", "cộng đồng", "hỗ trợ"], desc: "Có thể tìm hiểu y tế, điều dưỡng, dược học, công nghệ sinh học hoặc các ngành khoa học sức khỏe." },
  { name: "Kỹ thuật và công nghệ ứng dụng", keywords: ["kỹ thuật", "kĩ thuật", "máy móc", "thiết bị", "chế tạo", "thực hành", "vật lí"], desc: "Có thể tìm hiểu kỹ thuật điện - điện tử, cơ khí, tự động hóa hoặc cơ điện tử." }
];

const messages = document.getElementById("messages");
const choices = document.getElementById("choices");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const resetBtn = document.getElementById("resetBtn");
const stepLabel = document.getElementById("stepLabel");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");

let currentStep = 0;
let answers = [];
let finished = false;

function addMessage(text, sender = "bot") {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${sender}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  const time = document.createElement("span");
  time.className = "time";
  time.textContent = sender === "bot" ? "Sea · Trợ lý hướng nghiệp" : "Bạn";
  wrapper.append(bubble, time);
  messages.appendChild(wrapper);
  messages.scrollTop = messages.scrollHeight;
}

function updateProgress() {
  const step = Math.min(currentStep + 1, questions.length);
  const percent = finished ? 100 : Math.round((currentStep / questions.length) * 100);
  stepLabel.textContent = finished ? "Hoàn thành" : `Bước ${step} / ${questions.length}`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

function showChoices(items) {
  choices.replaceChildren();
  items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item;
    button.addEventListener("click", () => submitAnswer(item));
    choices.appendChild(button);
  });
}

function askQuestion() {
  if (currentStep >= questions.length) {
    showResult();
    return;
  }
  addMessage(questions[currentStep].text);
  showChoices(questions[currentStep].choices);
  updateProgress();
}

function submitAnswer(answer) {
  if (!answer || finished) return;
  addMessage(answer, "user");
  answers.push(answer);
  choices.replaceChildren();
  userInput.value = "";
  currentStep += 1;

  if (currentStep < questions.length) {
    window.setTimeout(askQuestion, 250);
  } else {
    window.setTimeout(showResult, 250);
  }
}

function showResult() {
  finished = true;
  updateProgress();

  const combined = answers.join(" ").toLocaleLowerCase("vi");
  const ranked = groups.map(group => ({
    ...group,
    score: group.keywords.reduce((total, keyword) => {
      return total + (combined.includes(keyword) ? 1 : 0);
    }, 0)
  })).sort((a, b) => b.score - a.score);

  const best = ranked.slice(0, 3);
  let result = "Cảm ơn bạn đã trả lời các câu hỏi! Dựa trên những chia sẻ của bạn, Sea gợi ý một số nhóm ngành để bạn tìm hiểu thêm:\n\n";
  best.forEach((group, index) => {
    result += `${index + 1}. ${group.name}\n${group.desc}\n\n`;
  });
  result += "Đây chỉ là gợi ý ban đầu, không phải kết luận về năng lực hay nghề nghiệp phù hợp nhất. Bạn hãy tìm hiểu chương trình học, yêu cầu tuyển sinh và trải nghiệm thực tế trước khi quyết định.";
  addMessage(result);
  showChoices(["Làm lại bài tư vấn", "Hỏi Sea về ngành công nghệ thông tin", "Hỏi Sea cách chọn ngành học"]);
}

function handleFreeText(text) {
  const normalized = text.toLocaleLowerCase("vi");
  if (finished && (normalized.includes("làm lại") || normalized.includes("bắt đầu lại"))) {
    resetChat();
    return;
  }
  if (finished) {
    if (normalized.includes("công nghệ") || normalized.includes("it")) {
      addMessage("Công nghệ thông tin gồm nhiều hướng như phát triển phần mềm, khoa học dữ liệu, an toàn thông tin và mạng máy tính. Bạn nên xem mình thích lập trình, phân tích dữ liệu hay vận hành hệ thống hơn, đồng thời tìm hiểu chương trình đào tạo của từng trường.");
    } else {
      addMessage("Khi chọn ngành, bạn có thể cân nhắc sở thích, môn học thế mạnh, năng lực, môi trường làm việc mong muốn và điều kiện học tập. Hãy đối chiếu thông tin từ website tuyển sinh chính thức của các trường.");
    }
    return;
  }
  submitAnswer(text);
}

function resetChat() {
  currentStep = 0;
  answers = [];
  finished = false;
  messages.replaceChildren();
  choices.replaceChildren();
  addMessage("Xin chào! Mình là Sea 🌊. Mình sẽ hỏi bạn 5 câu ngắn để gợi ý một số nhóm ngành đáng tìm hiểu. Chúng ta bắt đầu nhé!");
  askQuestion();
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;
  handleFreeText(text);
  userInput.value = "";
});
resetBtn.addEventListener("click", resetChat);

// Hiển thị câu hỏi đầu tiên sau lời chào.
window.setTimeout(askQuestion, 350);
