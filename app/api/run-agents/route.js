import { NextResponse } from 'next/server';
import { processEmails } from '@/agents/emailAgent';
import { processCalendar } from '@/agents/calendarAgent';
import { processTasks } from '@/agents/taskAgent';
import { orchestrateAgents, generateBriefingTranscript } from '@/agents/managerAgent';
import { DEMO_EMAILS, DEMO_EVENTS, DEMO_TASKS } from '@/lib/demoData';

export async function POST(request) {
  try {
    const body = await request.json();
    const isDemoMode = body.demoMode !== false;

    const emails = isDemoMode ? DEMO_EMAILS : (body.emails || []);
    const events = isDemoMode ? DEMO_EVENTS : (body.events || []);
    const existingTasks = isDemoMode ? DEMO_TASKS : (body.tasks || []);

    const logs = [];
    const addLog = (agent, action) => {
      logs.push({
        id: crypto.randomUUID(),
        agent,
        action,
        timestamp: new Date().toISOString(),
      });
    };

    // Step 1: Email Agent
    addLog('emailAgent', 'Starting email processing...');
    const emailResults = await processEmails(emails.slice(0, 5));
    addLog('emailAgent', `Processed ${emailResults.processed} emails`);

    // Step 2: Calendar Agent
    addLog('calendarAgent', 'Analyzing calendar...');
    const calendarResults = await processCalendar(events);
    addLog('calendarAgent', `Analyzed ${calendarResults.totalEvents} events, found ${calendarResults.conflicts?.length || 0} conflicts`);

    // Step 3: Task Agent
    addLog('taskAgent', 'Processing tasks...');
    const taskResults = await processTasks(emailResults, calendarResults, existingTasks);
    addLog('taskAgent', `Created ${taskResults.newTasks?.length || 0} new tasks`);

    // Step 4: Manager Agent
    addLog('managerAgent', 'Orchestrating agents and generating briefing...');
    const managerResults = await orchestrateAgents(emailResults, calendarResults, taskResults);
    addLog('managerAgent', 'Daily briefing generated');

    // Step 5: Generate briefing transcript
    addLog('managerAgent', 'Creating spoken briefing transcript...');
    const transcript = await generateBriefingTranscript(emailResults, calendarResults, taskResults);
    addLog('managerAgent', 'Briefing transcript ready');

    return NextResponse.json({
      success: true,
      emailResults,
      calendarResults,
      taskResults,
      managerResults,
      briefing: {
        transcript,
        date: new Date().toISOString().split('T')[0],
        status: 'ready',
      },
      logs,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Run agents error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
