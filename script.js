const API_URL = "https://api.green-api.com";

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function showResponse(data) {
  document.getElementById("response").value = JSON.stringify(data, null, 2);
}

function toChatId(phone) {
  return phone.replace(/\D/g, "") + "@c.us";
}

async function callApi(method, body) {
  const id = getValue("idInstance");
  const token = getValue("apiToken");

  if (!id || !token) {
    showResponse({ error: "Заполните idInstance и ApiTokenInstance" });
    return;
  }

  const url = `${API_URL}/waInstance${id}/${method}/${token}`;

  const options = body
    ? {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    : {};

  try {
    const res = await fetch(url, options);
    const text = await res.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    showResponse(res.ok ? data : { status: res.status, error: data });
  } catch (err) {
    showResponse({ error: "Не удалось выполнить запрос: " + err.message });
  }
}


function getSettings() {
  callApi("getSettings");
}

function getStateInstance() {
  callApi("getStateInstance");
}

function sendMessage() {
  callApi("sendMessage", {
    chatId: toChatId(getValue("phone")),
    message: getValue("message"),
  });
}

function sendFileByUrl() {
  const urlFile = getValue("fileUrl");
  callApi("sendFileByUrl", {
    chatId: toChatId(getValue("filePhone")),
    urlFile: urlFile,
    fileName: urlFile.split("/").pop(),
  });
}