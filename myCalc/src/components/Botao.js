import {touchableOpacity, Text, StyleSheet} from 'react-native';
import {CINZA_ESCURO, LARANJA, BRANCO, VERMELHO, CINZA_CLARO} from '../styles/colors';

/** 
    * Botão - Botão individual reutilizavel da calculadora
    * 
    * Props:
    * - label: {string} - O texto a ser exibido no botão (Ex: "7", "+", "=")
    * - tipo {string} 'numero' | 'operador' | 'igual' | 'limpar' | 'especial'
    * - largo {boolean} - Se true, o botão ocupa o dobro da largura (usado para "0")
    * - onPress: {function} - Função a ser chamada ao pressionar
*/
export default function Botao({label, tipo = 'numero', largo = false, onPress}) {
    //Escolhe a cor de fundo baseado no tipo
    const corFundo = {
        numero: CINZA_ESCURO,
        operador: LARANJA,
        igual: LARANJA,
        limpar: VERMELHO,
        especial: '#505050',  //CE, %, +/-
    }[tipo] || CINZA_ESCURO;

    //Escolhe a cor do texto
    const corTexto = tipo === 'especial' ? CINZA_CLARO : BRANCO;

    return (
        <TouchableOpacity
            style={[styles.botao, 
            {backgroundColor: corFundo},
            largo && styles.largo]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Text style={[styles.texto, {color: corTexto}]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    botao: {
        flex: 1,
        marginHorizontal: 6,
        marginVertical: 6,
        borderRadius: 999,  //circulo perfeito
        aspectRatio: 1, // sempre quadrado - vira círculo com borderRadius
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },

    //Botão largo ocupa 2 posições (ex: botão "0")
    largo: {
        flex: 2,
        aspectRatio: undefined, // desativa o 1:1 para poder ser largo
        borderRadius: 50,
        paddingHorizontal: 24,
        height: 72,
    },
    texto: {
        fontSize: 26,
        fontWeight: '500',
    },
});
//fim