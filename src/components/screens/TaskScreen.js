import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const {width} = Dimensions.get('window');

const TaskScreen = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.dateText}>Sunday, 2024 May</Text>
        <Icon name="calendar-outline" size={22} color="#333" />
      </View>

      {/* Date Circles */}
      <View style={styles.dateCircleRow}>
        {['24 Sat', '25 Sun', '26 Mon', '27 Tue', '28 Wed', '29 Thu'].map(
          (date, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.dateCircle,
                date.includes('25') && styles.activeDateCircle,
              ]}>
              <Text style={styles.dateTextSmall}>{date.split(' ')[0]}</Text>
              <Text style={styles.dateTextSmall}>{date.split(' ')[1]}</Text>
            </TouchableOpacity>
          ),
        )}
      </View>

      {/* Cards */}
      <View style={styles.cardRow}>
      <View style={[styles.card, { backgroundColor: '#FFCCCC' }]}>
  <Text style={styles.cardTitle}>Kitchen Menu</Text>
  <Text style={styles.cardSub}>2 Recipes</Text>
  <View style={styles.progressBackground}>
    <View style={[styles.progressFill, { width: '80%' }]} />
  </View>
  <Text style={{fontSize:12}}>Completed 80%</Text>
</View>

<View style={[styles.card, { backgroundColor: '#CCF5FF' }]}>
  <Text style={styles.cardTitle}>Grocery List</Text>
  <Text style={styles.cardSub}>200 Items</Text>
  <View style={styles.progressBackground}>
    <View style={[styles.progressFill, { width: '70%' }]} />
  </View>
  <Text style={styles.progressText}>Bought 70%</Text>
</View>

<View style={[styles.card, { backgroundColor: '#CCFFCC' }]}>
  <Text style={styles.cardTitle}>Spiritual Goals</Text>
  <Text style={styles.cardSub}>10 Goals</Text>
  <View style={styles.progressBackground}>
    <View style={[styles.progressFill, { width: '50%' }]} />
  </View>
  <Text style={styles.progressText}>Achieved 50%</Text>
</View>

       
</View>
      {/* Task Filter Tabs */}
      <View style={styles.tabRow}>
        <Text style={styles.tabText}>In Progress</Text>
        <Text style={styles.tabText}>Overdue</Text>
        <Text style={styles.activeTab}>Completed</Text>
        <Icon
          name="search-outline"
          size={22}
          color="#555"
          style={{marginLeft: 'auto'}}
        />
      </View>

      {/* Tasks */}
      <Text style={styles.dateHeading}>23-05-2025</Text>
      {Array(3)
        .fill(0)
        .map((_, i) => (
          <View key={i} style={styles.taskCard}>
            <View style={styles.taskRow}>
              <Icon name="radio-button-on-outline" size={20} color="#A88EF0" />
              <View>
                <Text style={styles.taskTitle}>Omelette</Text>
                <Text style={styles.taskTime}>23-05 10:00 am - 10:30 am</Text>
              </View>
            </View>
            <View style={styles.iconRow}>
              <Icon name="calendar-outline" size={18} />
              <Icon name="earth-outline" size={18} />
              <Icon name="repeat-outline" size={18} />
            </View>
          </View>
        ))}

      {/* Older Date */}
      <Text style={styles.dateHeading}>21-05-2025</Text>
      <View style={styles.taskCard}>
        <View style={styles.taskRow}>
          <Icon name="radio-button-on-outline" size={20} color="#A88EF0" />
          <View>
            <Text style={styles.taskTitle}>Omelette</Text>
            <Text style={styles.taskTime}>21-05 10:00 am - 10:30 am</Text>
          </View>
        </View>
        <View style={styles.iconRow}>
          <Icon name="calendar-outline" size={18} />
          <Icon name="earth-outline" size={18} />
          <Icon name="repeat-outline" size={18} />
        </View>
      </View>

      {/* Floating Button */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 16, backgroundColor: '#fff'},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {fontSize: 16, fontWeight: 'bold'},
  dateCircleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  dateCircle: {
    width: width / 8,
    height: width / 8,
    borderRadius: width / 16,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeDateCircle: {
    backgroundColor: '#A88EF0',
  },
  dateTextSmall: {
    fontSize: 12,
    color: '#333',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'nowrap',
    gap: 8,
  },
  card: {
    width: width / 3 - 10,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize:13
  },
  cardSub: {
    fontSize: 12,
    marginVertical: 2,
    
  },
  tabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 6,
    gap: 14,
  },
  tabText: {
    fontSize: 14,
    color: '#aaa',
  },
  activeTab: {
    fontSize: 14,
    color: '#fff',
    backgroundColor: '#A88EF0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  dateHeading: {
    marginTop: 16,
    marginBottom: 6,
    color: '#999',
    fontWeight: 'bold',
  },
  taskCard: {
    backgroundColor: '#F2F0FD',
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  taskTitle: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  taskTime: {
    fontSize: 12,
    color: '#555',
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    gap: 12,
  },
  fab: {
    backgroundColor: '#A88EF0',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    right: 20,
    bottom: 70,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
  },
  bottomTab: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopColor: '#eee',
    borderTopWidth: 1,
    marginTop: 20,
  },
  progressBackground: {
    width: '100%',
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    marginTop: 5,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6a5acd',
    borderRadius: 5,
  },
});

export default TaskScreen;
