import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { styles } from './style';

type Props =  TouchableOpacityProps & {
  title: string;
};

export function Button2({title, ...rest}: Props) {
  return (
    
    <TouchableOpacity style={ styles.button} {...rest}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}
