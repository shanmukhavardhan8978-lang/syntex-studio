import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main(){
  const course = await prisma.course.upsert({where:{slug:'foundations'},update:{},create:{slug:'foundations',title:'JavaScript foundations',description:'Build the core mental models that make JavaScript click.',level:'Beginner',durationMinutes:200}});
  const module = await prisma.module.create({data:{title:'Start here',order:1,courseId:course.id}});
  const lesson = await prisma.lesson.create({data:{slug:'first-program',title:'Your first JavaScript program',order:1,moduleId:module.id,content:{objective:'Write your first script and use the console.'}}});
  await prisma.exercise.create({data:{lessonId:lesson.id,starterCode:"const message = 'Hello, JavaScript!';",hints:['Use console.log(value).'],testCases:{create:[{label:'Prints the message exactly once'},{label:'Uses the message variable'}]}}});
}
main().finally(()=>prisma.$disconnect());
