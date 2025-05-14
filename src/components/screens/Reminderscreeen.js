import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Linking,
  StyleSheet,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';


const TaskDetailsScreen = () => {
  const [menuVisible, setMenuVisible] = React.useState(false);
   const navigation = useNavigation();  
  

  const recipeUrl = 'https://joyfoodsunshine.com/omelette-recipe/';

    const handleAction = (type) => {
      
    setMenuVisible(false);
    if (type === 'done') {
      console.log('Marked as Done');
    } else if (type === 'delete') {
      Alert.alert(
        "Delete Task",
        "Are you sure you want to delete this task?",
        [
          {
            text: "Cancel",
            onPress: () => console.log("Cancel pressed"),
            style: "cancel",
          },
          {
            text: "Delete",
            onPress: () => console.log("Task Deleted"),
            style: "destructive",
          },
        ]
      );
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
     <View style={styles.headerRow}>
  {/* Back icon and title in one row */}
  <View style={styles.leftHeader}>
     <TouchableOpacity onPress={() => navigation.goBack()}>  
      <Icon
        name="arrow-back-outline"
        size={24}
        color="#000"
        style={styles.headerIcon}
      />
    </TouchableOpacity>
    <Text style={styles.title}>Omelette</Text>
  </View>

  {/* Three dots menu */}
  <View style={styles.menuContainer}>
    <TouchableOpacity onPress={() => setMenuVisible(!menuVisible)}>
      <Icon name="ellipsis-vertical" size={24} color="#000" />
    </TouchableOpacity>

    {menuVisible && (
      <View style={styles.menuBox}>
        <TouchableOpacity onPress={() => handleAction('done')}>
          <Text style={styles.menuItem}>Mark as Done</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleAction('delete')}>
          <Text style={styles.menuItem}>Delete</Text>
        </TouchableOpacity>
      </View>
    )}
  </View>
</View>


      <Text style={styles.subHeading}>Sub-task</Text>

      {['Hello', 'Hello', 'Hello'].map((task, index) => (
        <View key={index} style={styles.radioContainer}>
          <TouchableOpacity style={styles.radioOuter}>
            {index === 0 && <View style={styles.radioInner} />}
          </TouchableOpacity>
          <Text
            style={[styles.radioLabel, index === 0 && { color: '#aaa' }]}
          >
            {task}
          </Text>
        </View>
      ))}

      <InfoItem icon="time-outline" label="Time" value="10:00am" />
      <InfoItem icon="calendar-outline" label="Date" value="23-05-2025" />
      <InfoItem icon="alarm-outline" label="Reminder" value="10:00am" />
      <InfoItem icon="repeat-outline" label="Repeat Task" value="Daily" />

      {/* Recipe */}
      <View style={styles.infoRow}>
        <Icon name="globe-outline" size={20} color="#888" />
        <Text style={styles.label}>Recipe Link</Text>
      </View>
      <TouchableOpacity onPress={() => Linking.openURL(recipeUrl)}>
        <Text style={styles.link}>{recipeUrl}</Text>
      </TouchableOpacity>

      {/* Description */}
      <View style={styles.infoRow}>
        <Icon name="document-text-outline" size={20} color="#888" />
        <Text style={styles.label}>Description</Text>
      </View>
      <Text style={styles.description}>
        Enjoy a quick, protein-rich meal to start the day right.
      </Text>

      {/* Edit Button */}
      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editButtonText}>Edit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    <Icon name={icon} size={20} color="#888" />
    <Text style={styles.label}>{label}</Text>
    <View style={styles.infoValueBox}>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp('5%'),
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp('2%'),
  },
  headerIcon: {
    marginRight: wp('2%'),
  },
  title: {
    fontSize: wp('6%'),
    fontWeight: 'bold',
    textAlign: 'center',
  },
  menuContainer: {
    position: 'relative',
  },
  menuBox: {
    position: 'absolute',
    top: hp('4%'),
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    elevation: 5,
    zIndex: 10,
  },
  menuItem: {
    paddingVertical: 5,
    fontSize: 14,
    color: '#333',
  },
  subHeading: {
    fontSize: wp('4.5%'),
    marginBottom: hp('1%'),
    fontWeight: '600',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('1%'),
  },
  radioOuter: {
    height: wp('5.5%'),
    width: wp('5.5%'),
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#aaa',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp('3%'),
  },
  radioInner: {
    height: wp('3%'),
    width: wp('3%'),
    borderRadius: 50,
    backgroundColor: '#b5aaf2',
  },
  radioLabel: {
    fontSize: wp('4%'),
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('1%'),
  },
  label: {
    marginLeft: wp('2.5%'),
    fontSize: wp('4%'),
    color: '#444',
  },
  infoValueBox: {
    marginLeft: 'auto',
    backgroundColor: '#f2f0ff',
    paddingVertical: hp('0.5%'),
    paddingHorizontal: wp('3%'),
    borderRadius: 8,
  },
  infoValue: {
    color: '#5c5c8a',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('2%'),
  },
  link: {
    color: '#6a5acd',
    textDecorationLine: 'underline',
    marginVertical: hp('1%'),
    fontSize: wp('3.8%'),
  },
  description: {
    fontSize: wp('3.8%'),
    color: '#555',
    marginBottom: hp('3%'),
    marginTop: hp('1%'),
  },
  editButton: {
    backgroundColor: '#b5aaf2',
    paddingVertical: hp('1.5%'),
    borderRadius: 25,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: wp('4.5%'),
    fontWeight: 'bold',
  },
  headerRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: hp('2%'),
},

leftHeader: {
  flexDirection: 'row',
  alignItems: 'center',
},

title: {
  fontSize: wp('5.5%'),
  fontWeight: 'bold',
  marginLeft: wp('2%'),
},

menuBox: {
  position: 'absolute',
  top: hp('4%'),
  right: 0,
  backgroundColor: '#fff',
  borderRadius: 8,
  padding: 10,
  elevation: 5,
  zIndex: 10,
  width: wp('40%'),
},

menuItem: {
  paddingVertical: 10,
  fontSize: wp('4.2%'), // Bigger font size
  color: '#333',
},

});

export default TaskDetailsScreen;
