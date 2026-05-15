import './Task.html';

import { Template } from 'meteor/templating';
import { TasksCollection } from '../api/tasksCollection';

Template.Task.events({
  'click .delete'() {
    TasksCollection.remove(this._id);
  }
});