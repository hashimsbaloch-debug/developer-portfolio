const guides = {
  taskflow: {
    title: 'Break a task into steps',
    steps: ['Open a task’s checklist and add two steps.', 'Check off a step and watch the progress bar update.', 'Move the task into Done when the work is complete.']
  },
  shopsphere: {
    title: 'Build a travel kit',
    steps: ['Set the category to Travel.', 'Open Product details to compare the pouch and bottle.', 'Add your picks to the cart and review the line totals.']
  },
  connectdesk: {
    title: 'Follow a support ticket',
    steps: ['Select a ticket or create one with New ticket.', 'Save a reply and change the ticket status.', 'Open Ticket activity to see the changes in order.']
  }
};

const project = document.querySelector('#project');
project.addEventListener('change', () => {
  const guide = guides[project.value];
  const name = project.selectedOptions[0].text;
  const url = '../' + project.value + '/';
  const list = document.querySelector('#steps');
  document.querySelector('#scenario').textContent = guide.title;
  list.replaceChildren();
  for (const step of guide.steps) {
    const entry = document.createElement('li');
    entry.textContent = step;
    list.append(entry);
  }
  document.querySelector('#full-project').href = url;
  document.querySelector('#frame-name').textContent = name + ' · Live preview';
  const frame = document.querySelector('#demo');
  frame.title = name + ' live preview';
  frame.src = url;
});
