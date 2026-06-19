import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from '../navigation/AppNavigator';

// Tipagem das props desta tela. O parâmetro "nome" é opcional, pois o usuário pode chegar nesta aba diretamente pela tabBar,
// sem vir do botão "Ver meus horários" da tela Início.
type Props = BottomTabScreenProps<RootTabParamList, 'Horários'>;

// Lista fictícia de horários de aula.

const horarios = [
    { dia: 'Segunda', materia: 'Matemática', horario: '08h às 09h40' },
    { dia: 'Terça', materia: 'Física', horario: '10h às 11h40' },
    { dia: 'Quarta', materia: 'Programação', horario: '13h às 14h40' },
    { dia: 'Quinta', materia: 'Inglês', horario: '09h50 às 10h40' },
    { dia: 'Sexta', materia: 'Educação Física', horario: '07h às 07h50' },
];

export default function HorariosScreen({ route }: Props) {
    // 'route.params' pode ser undefined se o usuário chegou aqui diretamente pela tabBar (sem passar pelo botão da tela Início)
    // Por isso usamos o operador "?."
    const nome = route.params?.nome;

    return (
        <View style={styles.container}>
            {nome ? (
                // Caso o nome tenha sido recebido como parâmetro, exibe a saudação personalizada
                <Text style={styles.titulo}>Olá, {nome}! Aqui estão seus horários:</Text>
            ) : (
                // Caso contrário, exibe mensagem genérica
                <Text style={styles.tituloGenerico}>Horários de aula não personalizados.</Text>
            )}

            <FlatList
                data={horarios}
                keyExtractor={(item) => item.dia}
                contentContainerStyle={styles.lista}
                renderItem={({ item }) => (
                    <View style={styles.cardHorario}>
                        <Text style={styles.dia}>{item.dia}</Text>
                        <Text style={styles.materia}>{item.materia}</Text>
                        <Text style={styles.hora}>{item.horario}</Text>
                    </View>
                )}
            />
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
        fontSize: 18,
        fontWeight: 'bold',
        color: '#003C71',
        marginBottom: 16,
    },
    tituloGenerico: {
        fontSize: 16,
        fontStyle: 'italic',
        color: '#666',
        marginBottom: 16,
    },
    lista: {
        paddingBottom: 20,
    },
    cardHorario: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#D9D9D9',
        borderRadius: 10,
        padding: 14,
        marginBottom: 10,
    },
    dia: {
        fontWeight: 'bold',
        color: '#003C71',
        width: 80,
    },
    materia: {
        flex: 1,
        color: '#1A1A1A',
        fontWeight: '600',
    },
    hora: {
        color: '#555',
        fontSize: 12,
    },
});