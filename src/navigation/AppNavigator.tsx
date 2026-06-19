import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import InicioScreen from '../screens/InicioScreen';
import HorariosScreen from '../screens/HorariosScreen';
import AjudaScreen from '../screens/AjudaScreen';

//RootTabParamList define os parâmetros que cada aba pode receber.
//-"Horários": { nome?: string } -> pode receber o nome do estudante 
//(opcional, pois o usuário também pode chegar nesta aba direto pela tabBar) 

export type RootTabParamList = {
    Início: undefined;
    Horários: { nome?: string } | undefined;
    Ajuda: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                initialRouteName="Início"
                screenOptions={({ route }) => ({
                    // Define o ícone de cada aba com base no nome da rota.
                    tabBarIcon: ({ color }) => {
                        if (route.name === 'Início') {
                            return <Ionicons name="home" size={28} color={color} />;
                        }
                        if (route.name === 'Horários') {
                            return <Ionicons name="calendar" size={28} color={color} />;
                        }
                        return <Ionicons name="help-circle" size={28} color={color} />;
                    },

                    tabBarActiveTintColor: '#FFFFFF',
                    tabBarInactiveTintColor: '#D9D9D9',

                    // Fundo da tabBar com o azul institucional
                    tabBarStyle: {
                        backgroundColor: '#003C71',
                        height: 60,
                        paddingBottom: 6,
                        paddingTop: 6,
                    },

                    // Somente ícones, sem texto embaixo
                    tabBarShowLabel: false,

                    headerStyle: { backgroundColor: '#003C71' },
                    headerTintColor: '#FFFFFF',
                    headerTitleStyle: { fontWeight: 'bold' },
                })}
            >
                <Tab.Screen name="Início" component={InicioScreen} />
                <Tab.Screen name="Horários" component={HorariosScreen} />
                <Tab.Screen name="Ajuda" component={AjudaScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}