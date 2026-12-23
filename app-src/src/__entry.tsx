
import React from 'react';
import { ExamsScreen, ExamRun } from "/tmp/g9repo/app-src/src/exams-index";
import { m1Exam } from "/tmp/g9repo/app-src/src/units/m1-exam";

const entries = [
  { number: '1', title: 'الأعداد الحقيقية', questions: 12, marks: 20 },
  { number: '2', title: 'كثيرات الحدود', questions: 11, marks: 20 },
  { number: '3', title: 'المستقيمات والدوائر', questions: 13, marks: 20 },
];
const scores = { '1': 14.5 };

export const screens = {
  exams: React.createElement(ExamsScreen, { subjectName: 'الرياضيات', entries, scores, onOpen: () => {}, onBack: () => {} }),
  exam: React.createElement(ExamRun, { title: 'الأعداد الحقيقية', exam: m1Exam.ar, scoreKey: 'math/1', onBack: () => {} }),
};
