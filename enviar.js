const amqp = require('amqplib');

async function enviarAlerta() {

    try {
        // Conecta no RabbitMQ que eu acabei de subir no Docker
        const conexao = await amqp.connect('amqp://localhost');
        const canal = await conexao.createChannel();
        
        // Cria a fila onde as mensagens vão se empilhar
        const nomeDaFila = 'fila_alertas';
        await canal.assertQueue(nomeDaFila, { durable: true });
        
        // O nosso Alerta (Simulando o hospital) mas poderia ser qualquer coisa, um pedido de compra, uma mensagem de chat, etc.
       // aqui os dados estâo direto no cod, porem poderia vim de uma api ou do BD 
        const alerta = {
            id: 1,
            leito: Math.floor(Math.random() * 1000),
            paciente: "Ramon Xavier",
            gravidade: "URGENTE",
            horario: new Date().toISOString()
        };

        // Transforma em texto e joga na fila, esse buffer.from transforma o texto em binário, que é o que o RabbitMQ entende
        const mensagemEmTexto = JSON.stringify(alerta);
        canal.sendToQueue(nomeDaFila, Buffer.from(mensagemEmTexto), { persistent: true });
        
        console.log(`Alerta enviado para a fila: ${mensagemEmTexto}`);

        // Fecha as conexões
        await canal.close();
        await conexao.close();

    } 
    
    catch (erro) {
        console.error("Erro ao enviar o alerta:", erro);
    }

}

enviarAlerta();

// pelo oq eu entendi a diferença do durable: true para o persistent: true é que o 
// durable: true salva a fila caso caia a energia ou o server falhe já o
// persistent: true é para a mensagem, se o RabbitMQ cair a mensagem continua existindo na fila.