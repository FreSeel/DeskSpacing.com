const successDuration = 5000;

export function createFeedback(document) {
  const message = document.createElement('div');
  message.className = 'planner-feedback';
  message.hidden = true;
  const notice = document.createElement('span');
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'icon-button planner-feedback-dismiss';
  dismiss.setAttribute('aria-label', 'Dismiss notification');
  dismiss.textContent = '×';
  dismiss.hidden = true;
  message.append(notice, dismiss);
  document.getElementById('rightSideContainer').append(message);
  const loading = document.createElement('p');
  loading.className = 'planner-loading';
  loading.setAttribute('role', 'status');
  loading.textContent = 'Loading your setup…';
  loading.hidden = true;
  document.getElementById('rightSideContainer').append(loading);
  const empty = document.createElement('p');
  empty.className = 'planner-empty';
  empty.textContent =
    'Your workspace is empty. Open Objects to add your first item.';
  empty.hidden = true;
  document.getElementById('rightSideContainer').append(empty);
  let isEmpty = false;
  let isLoading = false;
  let dismissTimer;

  function clear() {
    window.clearTimeout(dismissTimer);
    message.hidden = true;
    message.removeAttribute('data-success');
    notice.textContent = '';
    dismiss.hidden = true;
  }

  dismiss.addEventListener('click', clear);
  return {
    empty(active) {
      isEmpty = active;
      empty.hidden = !isEmpty || isLoading;
    },
    loading(active) {
      isLoading = active;
      loading.hidden = !active;
      empty.hidden = !isEmpty || isLoading;
    },
    clear,
    success(text) {
      clear();
      notice.setAttribute('role', 'status');
      message.setAttribute('data-success', '');
      notice.textContent = text;
      dismiss.hidden = false;
      message.hidden = false;
      dismissTimer = window.setTimeout(clear, successDuration);
    },
    error(error) {
      clear();
      notice.setAttribute('role', 'alert');
      notice.textContent =
        error.message || 'The setup could not be updated. Please try again.';
      message.hidden = false;
    },
    dispose() {
      window.clearTimeout(dismissTimer);
      message.remove();
      loading.remove();
      empty.remove();
    },
  };
}
