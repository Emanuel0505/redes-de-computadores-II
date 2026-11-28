const TOPIC = prompt("Topico da Sala: ");
    const nome = prompt("Seu nome:") || "anonimo";
    const msgs = document.getElementById("msgs");

    function mostrar(texto, minha) {
      const div = document.createElement("div");
      div.className = "msg" + (minha ? " eu" : "");
      div.textContent = texto;
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    }

    const client = mqtt.connect(`ws://${location.hostname}:9001`);

    client.on("connect", () => {
      client.subscribe(TOPIC);
      mostrar("Conectado ao broker!", false);
    });

    client.on("message", (topic, payload) => {
      const dados = JSON.parse(payload.toString());
      if (dados.user === nome) return; 
      mostrar(`[${dados.user}]:\n${dados.text}`, false);
    });

    document.getElementById("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("texto");
      const texto = input.value.trim();
      if (!texto) return;
      client.publish(TOPIC, JSON.stringify({ user: nome, text: texto }));
      mostrar(`[${nome}]:\n${texto}`, true);
      input.value = "";
    });