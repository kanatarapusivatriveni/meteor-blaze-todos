import { Meteor } from 'meteor/meteor';
import { TasksCollection } from '../imports/api/tasksCollection';

Meteor.startup(() => {
  if (TasksCollection.find().count() === 0) {
    const sampleTasks = [
      {
        text: 'Study Meteor',
        category: 'Work',
        createdAt: new Date(),
        order: 0
      },
      {
        text: 'Buy groceries',
        category: 'Personal',
        createdAt: new Date(),
        order: 1
      },
      {
        text: 'Submit assignment',
        category: 'Urgent',
         createdAt: new Date(),
        order: 2
      }
    ];

    sampleTasks.forEach(task => TasksCollection.insert(task));
  }
});