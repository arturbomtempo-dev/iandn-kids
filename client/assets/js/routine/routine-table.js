const WEEKDAYS = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sabado',
];

function groupTasksByTime(tasks) {
    const sortedTasks = tasks
        .map((task) => ({ ...task, weekDayIndex: WEEKDAYS.indexOf(task.weekDay) }))
        .sort((first, second) => first.time.localeCompare(second.time));

    const groups = [];

    for (const task of sortedTasks) {
        const lastGroup = groups[groups.length - 1];

        if (lastGroup && lastGroup[0].time === task.time) {
            lastGroup.push(task);
        } else {
            groups.push([task]);
        }
    }

    groups.forEach((group) =>
        group.sort((first, second) => first.weekDayIndex - second.weekDayIndex)
    );

    return groups;
}

function renderRoutineRows(tableBody, tasks, renderTask) {
    groupTasksByTime(tasks).forEach((group) => {
        const row = tableBody.insertRow();
        const timeCell = row.insertCell();

        timeCell.className = 'time-column';
        timeCell.textContent = group[0].time;

        WEEKDAYS.forEach((_, weekDayIndex) => {
            const cell = row.insertCell();
            const task = group.find((groupTask) => groupTask.weekDayIndex === weekDayIndex);

            cell.className = 'task-cell';
            cell.innerHTML = task ? renderTask(task) : '<p></p>';
        });
    });
}
