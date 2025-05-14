import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen'

const Homescreen = () => {
  const navigation = useNavigation()

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Welcome Section */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome to Your Dashboard</Text>
          <Text style={styles.descriptionText}>
            Manage your tasks and stay on top of your projects efficiently.
          </Text>
        </View>

        {/* Task Overview */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Upcoming Tasks</Text>
          <View>
            {['Task 1: Design New Feature', 'Task 2: Code Review', 'Task 3: QA Testing', 'Task 4: Team Meeting'].map((task, index) => (
              <View key={index} style={styles.taskCard}>
                <Text style={styles.taskTitle}>{task}</Text>
                <TouchableOpacity
                  style={styles.taskButton}
                  onPress={() => navigation.navigate('Tasks')}>
                  <Text style={styles.buttonText}>View Details</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Team Members */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Team Members</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['John Doe', 'Jane Smith', 'Paul Green'].map((member, index) => (
              <View key={index} style={styles.memberCard}>
                <Text style={styles.memberName}>{member}</Text>
                <TouchableOpacity
                  style={styles.viewProfileButton}
                  onPress={() => navigation.navigate('Tasks')}>
                  <Text style={styles.buttonText}>View Profile</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Navigation Buttons */}
        <View style={styles.navigationContainer}>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Tasks')}>
            <Text style={styles.buttonText}>Go to Task Details</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Tasks')}>
            <Text style={styles.buttonText}>View Projects</Text>
          </TouchableOpacity>
        </View>

        {/* Extra space at bottom */}
        <View style={{ height: hp('5%') }} />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: hp('5%'), 
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: wp('5%'),
  },
  welcomeContainer: {
    marginBottom: hp('3%'),
  },
  welcomeText: {
    fontSize: wp('7%'),
    fontWeight: 'bold',
    color: '#333',
  },
  descriptionText: {
    fontSize: wp('4%'),
    color: '#666',
    marginTop: hp('1%'),
  },
  sectionContainer: {
    marginVertical: hp('2%'),
  },
  sectionTitle: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    color: '#444',
    marginBottom: hp('1%'),
  },
  taskCard: {
    backgroundColor: '#f2f2f2',
    padding: wp('4%'),
    borderRadius: 10,
    marginBottom: hp('2%'),
    alignItems: 'center',
  },
  taskTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    color: '#333',
  },
  taskButton: {
    marginTop: hp('1%'),
    backgroundColor: '#6a5acd',
    paddingVertical: hp('1%'),
    borderRadius: 25,
    width: wp('40%'),
    alignItems: 'center',
  },
  memberCard: {
    marginRight: wp('4%'),
    width: wp('30%'),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: wp('3%'),
  },
  memberName: {
    fontSize: wp('4.5%'),
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
  },
  viewProfileButton: {
    marginTop: hp('1%'),
    backgroundColor: '#6a5acd',
    paddingVertical: hp('0.4%'),
    borderRadius: 25,
    width: wp('30%'),
    alignItems: 'center',
  },
  navigationContainer: {
    marginTop: hp('3%'),
   
  },
  button: {
    backgroundColor: '#6a5acd',
    paddingVertical: hp('1.5%'),
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  buttonText: {
    color: '#fff',
    // fontSize: wp('4%'),
    fontWeight: 'bold',
  },
})

export default Homescreen
