const amqp = require('amqplib');

async function iniciarConsumidor() {

    try {
        // Conecta no mesmo servidor do RabbitMQ
        const conexao = await amqp.connect('amqp://localhost');
        const canal = await conexao.createChannel();
        
        const nomeDaFila = 'fila_alertas';
        
        // Garante que a fila existe antes de tentar ler
        await canal.assertQueue(nomeDaFila, { durable: true });
        
        console.log(`Aguardando novas mensagens na fila '${nomeDaFila}'... Para sair, aperte CTRL+C`);

        // O método 'consume' fica vigiando a fila. Toda vez que uma mensagem chegar, ele executa a função de dentro.
        canal.consume(nomeDaFila, (msg) => {
            if (msg !== null) {
                // Aqui o O .toString() transforma o binario na mensagem de volta
                const conteudoTexto = msg.content.toString();
                
                // Transforma o Texto em um objeto JSON (para você usar no código se quiser)
                const alertaObjeto = JSON.parse(conteudoTexto);
                
                console.log("  [ALERTA RECEBIDO NO HOSPITAL]");
                console.log(`Paciente: ${alertaObjeto.paciente}`);
                console.log(`Leito: ${alertaObjeto.leito}`);
                console.log(`Gravidade: ${alertaObjeto.gravidade}`);
                console.log(`Horário do evento: ${alertaObjeto.horario}`);
                console.log("-----------------------------------------");

                // esse ack vem de "acknowledge" e é para avisar o RabbitMQ que a mensagem foi processada e pode ser removida da fila
                canal.ack(msg);
            }
        });

    }
    
    catch (erro) {
        console.error("Erro durante o processo:", erro);
    }
}

// chamo para sempre ficar ouvindo a fila
iniciarConsumidor();