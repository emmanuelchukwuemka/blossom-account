import React, { useEffect, forwardRef, useImperativeHandle, useState } from 'react';
import { View, StyleSheet } from 'react-native';

const SpinnerManager = forwardRef((_props, ref) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');

  useImperativeHandle(ref, () => ({
    show: (msg: string = '') => {
      setMessage(msg);
      setVisible(true);
    },
    hide: () => setVisible(false),
  }));

  useEffect(() => {
    console.log('Spinner visibility:', visible);
  }, [visible]);

  return (<></>
    // {visible && <View style={styles.container}>
    //   <Spinner visible={visible} textContent={message} textStyle={styles.textStyle} />
    // </View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
  },
  textStyle: {
    color: '#FFF',
    fontSize:12
  },
});

const SpinnerUtility = {
  ref: React.createRef<any>(),

  show(message = 'Loading...') {
    if (this.ref.current) {
      this.ref.current.show(message);
    } else {
      console.error('SpinnerManager is not initialized.');
    }
  },
  hide() {
    if (this.ref.current) {
      this.ref.current.hide();
    } else {
      console.error('SpinnerManager is not initialized.');
    }
  },
};

export { SpinnerManager, SpinnerUtility };
