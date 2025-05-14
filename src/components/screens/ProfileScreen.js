import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const ProfileScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Muhammad Ismail</Text>
        <Text style={styles.role}>Frontend Developer</Text>
      </View>

      {/* Profile Info */}
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Email</Text>
        <Text style={styles.infoText}>mi2694598@gmail.com.com</Text>

        <Text style={styles.infoTitle}>Phone</Text>
        <Text style={styles.infoText}>+92 3029154977</Text>

        <Text style={styles.infoTitle}>Location</Text>
        <Text style={styles.infoText}>Islamabad Pakistan</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.logoutButton]}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  container: {
    padding: wp('5%'),
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: hp('3%'),
  },
  avatar: {
    width: wp('30%'),
    height: wp('30%'),
    borderRadius: wp('15%'),
    marginBottom: hp('2%'),
  },
  name: {
    fontSize: wp('6%'),
    fontWeight: 'bold',
    color: '#333',
  },
  role: {
    fontSize: wp('4%'),
    color: '#666',
  },
  infoSection: {
    alignSelf: 'stretch',
    backgroundColor: '#f9f9f9',
    padding: wp('5%'),
    borderRadius: 10,
    marginBottom: hp('3%'),
  },
  infoTitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#444',
    marginTop: hp('1.5%'),
  },
  infoText: {
    fontSize: wp('4%'),
    color: '#666',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#6a5acd',
    paddingVertical: hp('1.5%'),
    width: '80%',
    borderRadius: 25,
    marginBottom: hp('2%'),
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: '#ff4d4d',
  },
  buttonText: {
    color: '#fff',
    fontSize: wp('4%'),
    fontWeight: 'bold',
  },
})
