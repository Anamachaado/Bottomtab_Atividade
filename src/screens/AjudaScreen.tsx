import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

//Lista de perguntas frequentes (FAQ) exibidas na aba Ajuda.

const perguntasFrequentes = [
    'Como acessar o SIGAA?',
    'Como solicitar declaração de matrícula?',
    'Onde consultar minhas notas?',
];

export default function AjudaScreen() {
    // Exibe um Alert nativo com a mensagem de contato
    const falarComSuporte = () => {
        Alert.alert('Fale conosco', 'Entre em contato pelo e-mail suporte@cefetmg.br');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Perguntas Frequentes</Text>

            {/* Percorremos o array de perguntas com .map() para
          renderizar um card para cada uma */}
            {perguntasFrequentes.map((pergunta, index) => (
                <View key={index} style={styles.cardPergunta}>
                    <Text style={styles.iconePergunta}>?</Text>
                    <Text style={styles.textoPergunta}>{pergunta}</Text>
                </View>
            ))}

            <TouchableOpacity style={styles.botaoContato} onPress={falarComSuporte}>
                <Text style={styles.textoBotao}>Fale conosco</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 20,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#003C71',
        marginBottom: 16,
    },
    cardPergunta: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#D9D9D9',
        borderRadius: 10,
        padding: 14,
        marginBottom: 10,
    },
    iconePergunta: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#F2994A',
        marginRight: 10,
    },
    textoPergunta: {
        flex: 1,
        color: '#1A1A1A',
        fontSize: 14,
    },
    botaoContato: {
        marginTop: 16,
        backgroundColor: '#003C71',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    textoBotao: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});