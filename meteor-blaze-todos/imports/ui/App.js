import { Template } from 'meteor/templating';
import { TasksCollection } from '../api/tasksCollection';

Template.App.events({
  'submit .task-form'(event) {
    event.preventDefault();

    const text = event.target.text.value;
    const category = event.target.category.value;

    const order = TasksCollection.find().count();

    TasksCollection.insert({
      text,
      category,
      createdAt: new Date(),
      order
    });

    event.target.reset();
  }
});