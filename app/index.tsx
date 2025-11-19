import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const index = () => {


	//Normal Function

	function printData1 () {
		console.log("Hello Developer This is normal Function");
	}


	// Arrow Function

	const printData2 = () => {
		console.log("Hello Developer This is arrow Function");
	}




	return (
		<View>
			<Text>index</Text>
		</View>
	)
}

export default index

const styles = StyleSheet.create({})