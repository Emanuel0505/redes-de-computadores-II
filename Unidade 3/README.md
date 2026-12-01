# Chat MQTT

Projeto da Unidade 3 da disciplina de Redes de Computadores II. Esta aplicação demonstra comunicação MQTT por meio de um chat simples executado no navegador.

## Como funciona

- O **produtor** publica mensagens no broker MQTT.
- O **broker** Eclipse Mosquitto recebe e distribui as mensagens.
- Os **consumidores** inscritos no mesmo tópico recebem as mensagens.

Cada navegador se conecta ao broker por WebSocket e usa o nome informado pelo usuário como remetente das mensagens.

## Requisitos

- Docker
- Docker Compose
- Navegador web

## Executando

Na pasta `Unidade 3`, execute:

```bash
docker compose up -d --build

# para publicar na rede com o nome de chat.local
avahi-publish -a -R chat.local $(ip route get 1 | awk '{print $7; exit}')
```

Depois, acesse:

```text
http://localhost:8080
```



Ao abrir a página, informe o tópico da sala e seu nome. Abra a página em outros navegadores ou abas e use o mesmo tópico para trocar mensagens.

## Portas

| Serviço | Porta |
| --- | --- |
| Página do chat | 8080 |
| MQTT | 1883 |
| MQTT por WebSocket | 9001 |

Para verificar os containers:

```bash
docker compose ps
```

Para encerrar o ambiente:

```bash
docker compose down
```

## Estrutura

- `docker-compose.yaml`: configura o broker Mosquitto e o servidor web Apache.
- `mosquitto.conf`: configura a comunicação MQTT e WebSocket.
- `run.sh`: reinicia os containers.
- `web/index.html`: estrutura da interface do chat.
- `web/script.js`: conexão MQTT, publicação e consumo de mensagens.
- `web/index.css`: estilos da interface.
