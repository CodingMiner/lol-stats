declare module '*.png' {
  const value: number;
  export default value;
}

declare module '*.jpg' {
  const value: number;
  export default value;
}

declare module '*.jpeg' {
  const value: number;
  export default value;
}

declare module 'react-native-vector-icons/MaterialIcons' {
  import {Component} from 'react';
  import {TextStyle, ViewStyle} from 'react-native';

  interface IconProps {
    name: string;
    size?: number;
    color?: string;
    style?: TextStyle | ViewStyle;
  }

  export default class Icon extends Component<IconProps> {}
}

declare module 'react-native-config' {
  interface NativeConfig {
    RIOT_API_KEY?: string;
    RIOT_REGION?: string;
  }

  const Config: NativeConfig;
  export default Config;
}
