import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfdfd',
    justifyContent: 'flex-end',
    padding: 24,
  },

  displayContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  displayText: {
    fontSize: 60,
    color: '#000',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  button: {
    backgroundColor: '#f2f2f2',
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  zeroButton: {
    width: 160,
    borderRadius: 35,
  },

  buttonText: {
    fontSize: 28,
    color: '#000',
  },

  operatorButton: {
    backgroundColor: '#fff2e0',
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  operatorText: {
    fontSize: 28,
    color: '#ff9500',
    fontWeight: 'bold',
  },

  equalButton: {
    backgroundColor: '#ff9500',
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  equalText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },

  clearButton: {
    backgroundColor: '#f2f2f2',
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  clearText: {
    fontSize: 22,
    color: '#000',
  },
});
