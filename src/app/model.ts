export interface Note {
id: number;
title: string;
content: string;
}


export interface Task {
id: number;
text: string;
done: boolean;
}


export interface Todo {
id: number;
title: string;
tasks: Task[];
}