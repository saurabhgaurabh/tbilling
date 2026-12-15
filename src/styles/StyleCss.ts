import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#080F27',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingVertical: 35,
    },
    glowOne: {
        position: 'absolute',
        width: 230,
        height: 230,
        borderRadius: 115,
        backgroundColor: 'rgba(232,90,40,0.16)',
        top: -80,
        right: -80,
    },
    glowTwo: {
        position: 'absolute',
        width: 220,
        height: 220,
        borderRadius: 110,
        backgroundColor: 'rgba(48,74,125,0.30)',
        bottom: -70,
        left: -80,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logo: {
        width: 100,
        height: 85,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        marginBottom: 22,
    },
    heading: {
        fontSize: 29,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 13,
        color: '#B3BDD7',
    },
    glassCard: {
        backgroundColor: 'rgba(255,255,255,0.09)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.20)',
        borderRadius: 24,
        padding: 22,
        elevation: 12,
    },
    label: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 10,
        marginTop: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.07)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
        borderRadius: 12,
        paddingHorizontal: 13,
        marginBottom: 17,
        minHeight: 54,
    },
    inputIcon: {
        color: '#B3BDD7',
        fontSize: 18,
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 14,
        paddingVertical: 12,
    },
    showPassword: {
        color: '#F47B4C',
        fontWeight: '600',
        fontSize: 12,
    },
    forgotButton: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotText: {
        color: '#F47B4C',
        fontSize: 13,
        fontWeight: '600',
    },
    loginButton: {
        backgroundColor: '#E85A28',
        borderRadius: 12,
        height: 54,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    secureText: {
        textAlign: 'center',
        color: '#B3BDD7',
        fontSize: 11,
        marginTop: 20,
    },
    footer: {
        textAlign: 'center',
        color: '#8D9CC3',
        fontSize: 11,
        marginTop: 30,
    },
});

export default styles;