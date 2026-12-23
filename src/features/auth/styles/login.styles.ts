import { StyleSheet } from 'react-native';
import Colors from '../../../constants/colors';

const styles = StyleSheet.create({

  backgroundGlowTop:{
    position:'absolute',
    width:230,
    height:230,
    borderRadius:115,
    backgroundColor:'rgba(232,90,40,0.16)',
    top:-80,
    right:-80,
  },

  backgroundGlowBottom:{
    position:'absolute',
    width:220,
    height:220,
    borderRadius:110,
    backgroundColor:'rgba(48,74,125,0.30)',
    bottom:-70,
    left:-80,
  },

  scrollContent:{
    flexGrow:1,
    justifyContent:'center',
    paddingHorizontal:24,
    paddingVertical:35,
  },

  pageHeader:{
    alignItems:'center',
    marginBottom:32,
  },

  pageTitle:{
    fontSize:30,
    fontWeight:'800',
    color:Colors.text.primary,
  },

  pageSubtitle:{
    marginTop:8,
    color:Colors.text.secondary,
    fontSize:14,
    textAlign:'center',
  },

  loginCard:{
    backgroundColor:Colors.glass.background,
    borderWidth:1,
    borderColor:Colors.glass.border,
    borderRadius:24,
    padding:24,
  },

  forgotPassword:{
    alignSelf:'flex-end',
    color:Colors.orange[500],
    marginTop:10,
    marginBottom:22,
    fontWeight:'600',
  },

  securityText:{
    textAlign:'center',
    marginTop:20,
    color:Colors.text.secondary,
    fontSize:12,
  },

  footerText:{
    marginTop:35,
    textAlign:'center',
    color:Colors.text.muted,
    fontSize:12,
  },

});

export default styles;