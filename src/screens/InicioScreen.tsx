import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from '../navigation/AppNavigator';

// Tipagem das props desta tela, definida no RootTabParamList (AppNavigator.tsx)
type Props = BottomTabScreenProps<RootTabParamList, 'Início'>;

// Lista fictícia de notícias exibidas na tela inicial.
// Cada notícia tem um título e um resumo; ao tocar, abre o site do CEFET-MG.

const noticias = [
    {
        titulo: 'Matrículas para o 3º período abertas',
        resumo: 'Confira o calendário e os documentos necessários.',
    },
    {
        titulo: 'Semana de Tecnologia 2026',
        resumo: 'Inscrições abertas para palestras e oficinas práticas.',
    },
    {
        titulo: 'Edital de monitoria publicado',
        resumo: 'Alunos interessados podem se inscrever até o fim do mês.',
    },
];

const NOME_ESTUDANTE = 'Aluninho';

export default function InicioScreen({ navigation }: Props) {
    // Abre o site institucional no navegador do dispositivo
    const abrirSite = () => {
        Linking.openURL('https://www.varginha.cefetmg.br/');
    };

    return (
        // ScrollView permite rolar a tela caso o conteúdo seja maior que a tela
        <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
            <Text style={styles.boasVindas}>Olá, {NOME_ESTUDANTE}! 👋</Text>
            <Text style={styles.subtitulo}>Bem-vinda(o) ao Meu CEFET-MG</Text>

            <Text style={styles.secaoTitulo}>Notícias</Text>
            {noticias.map((noticia, index) => (
                <TouchableOpacity key={index} style={styles.cardNoticia} onPress={abrirSite}>
                    <Text style={styles.noticiaTitulo}>{noticia.titulo}</Text>
                    <Text style={styles.noticiaResumo}>{noticia.resumo}</Text>
                    <Text style={styles.linkSite}>Ler mais no site →</Text>
                </TouchableOpacity>
            ))}

            {/* Botão que navega para a aba "Horários", enviando o nome
          do estudante como parâmetro */}
            <TouchableOpacity
                style={styles.botaoHorarios}
                onPress={() => navigation.navigate('Horários', { nome: NOME_ESTUDANTE })}
            >
                <Text style={styles.textoBotao}>Ver meus horários</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    conteudo: {
        padding: 20,
        paddingBottom: 40,
    },
    boasVindas: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#003C71',
    },
    subtitulo: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    secaoTitulo: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 10,
    },
    cardNoticia: {
        backgroundColor: '#D9D9D9',
        borderRadius: 10,
        padding: 14,
        marginBottom: 12,
    },
    noticiaTitulo: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#1A1A1A',
        marginBottom: 4,
    },
    noticiaResumo: {
        fontSize: 13,
        color: '#444',
        marginBottom: 6,
    },
    linkSite: {
        fontSize: 12,
        color: '#003C71',
        fontWeight: '600',
    },
    botaoHorarios: {
        marginTop: 10,
        backgroundColor: '#F2994A',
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