# Alerta de emergencia — Event-Driven Architecture

Sistema desacoplado de envio e processamento de alertas de emergência em tempo real, como exemplo fiz como se fosse um hospital mas pode ser adaptado como quiser , utilizando a arquitetura orientada a eventos (Event-Driven Architecture) com Node.js e RabbitMQ rodando em contêineres Docker.

## Tecnologias Utilizadas
* **Node.js** — Ambiente de execução JavaScript.
* **RabbitMQ** — Message Broker (Mensageria) para gerenciamento de filas assíncronas.
* **Docker & WSL 2** — Virtualização e isolamento da infraestrutura.
* **amqplib** — Biblioteca de integração com o protocolo AMQP.

## A Arquitetura do Projeto
O projeto foi construído focando no **desacoplamento total** entre os serviços:
1. **Produtor (`enviar.js`)**: Simula o sistema à beira do leito que gera alertas de emergência e posta na fila.
2. **Mensageria (`RabbitMQ`)**: Garante a resiliência e a persistência dos dados caso o consumidor fique offline.
3. **Consumidor (`receber.js`)**: O trabalhador (*worker*) da recepção que consome os alertas e confirma o recebimento (`ACK`).

## Como Executar o Projeto

### Pré-requisitos
* Docker Desktop instalado e rodando (via WSL 2).
* Node.js instalado na máquina.

### 1. Subir o RabbitMQ no Docker

docker run -d --name meu-rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management

### 2. Instalar as Dependências
Abra o terminal na raiz do projeto e instale a biblioteca de integração: npm install

### 3. Para visualizar a fila abra o seu navegador e coloque 

URL: http://localhost:15672 essa url vai abrir o rabbit

Usuário: guest
Senha: guest