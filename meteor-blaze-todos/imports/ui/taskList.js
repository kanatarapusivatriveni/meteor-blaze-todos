import './taskList.html';
import './Task';

import Sortable from 'sortablejs';
import { Template } from 'meteor/templating';
import { TasksCollection } from '../api/tasksCollection';

Template.taskList.helpers({
  tasks() {
    return TasksCollection.find({}, {
      sort: { order: 1 }
    });
  }
});

Template.taskList.onRendered(function () {
  const list = document.getElementById('sortable-list');

  Sortable.create(list, {
    animation: 150,

    onEnd() {
         const items = list.querySelectorAll('li');

      items.forEach((item, index) => {
        const id = item.dataset.id;

        TasksCollection.update(id, {
          $set: {
            order: index
          }
        });
      });
    }
  });
});