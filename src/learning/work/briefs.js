// Editorial briefs are shared across languages. Each reply is judged
// against the stated request, not against one universal way of speaking.
export const briefs = [
    {
        id:'business', title:'Business', name:'The revised quote', person:'last_bus', role:'Festival chair',
        description:'Explain a price increase without promising more than you know.',
        situation:'A new quote puts production costs up 15%. Ask the finance committee for a meeting on Tuesday at ten. You expect ticket sales to rise by 20%, but the forecast is uncertain.',
        recipient:'Finance committee', mission:'council', theme:'A public hearing',
        words:['the quote or estimate','the meeting','the time allowed','to hire','to dismiss an employee'],
        email:[
            ['Greeting','Open a formal request to a committee whose members you haven’t met.', 'This greets the committee formally.', 'That greeting assumes a familiar group. You don’t know these readers yet.'],
            ['Purpose','Say you’d like a meeting to present the new quote.', 'The committee knows what you need and why.', 'This asks for a meeting without explaining what it’s about.'],
            ['Request','Propose Tuesday at ten and ask if it works.', 'A reader can check their calendar and answer.', 'Check the day. Your proposed time is on Tuesday.'],
            ['Sign-off','Close the request politely.', 'The closing suits a first professional contact.', 'Save that casual sign-off for a closer relationship.']
        ],
        meeting:[
            ['Why are you requesting a budget increase?', 'Give the documented reason and the size of the increase.', 'The quote supports the figure you gave.', 'You’ve asked for more money but haven’t explained the increase.', 'You quoted the sales forecast. Look for the change in production costs.'],
            ['Can you guarantee an increase in ticket sales?', 'Share the forecast and make its limits clear.', 'You have distinguished an estimate from a promise.', 'A projection is uncertain. Avoid giving a guarantee.', 'This leaves the committee without the forecast they need.']
        ],
        outcome:'The committee has a request it can evaluate. The figures are still estimates.'
    },
    {
        id:'tech', title:'Technology', name:'The booking page', person:'studio_rights', role:'Design lead',
        description:'Report a fault and agree on a safe time to publish a fix.',
        situation:'The festival booking page shows the wrong date on phones. A fix is ready for testing on Monday. The release is planned for Tuesday if the test goes well.',
        recipient:'Booking team', mission:'project', theme:'A project under pressure',
        words:['the software','the update','the software bug','the keyboard','to save a file'],
        email:[
            ['Greeting','Greet the whole team.', 'This includes everyone on the thread.', 'You’re writing to the whole team. This only greets the designer.'],
            ['Problem','Name the fault and the device it affects.', 'The team knows what to look for on a phone.', 'This message leaves the fault and the device unclear.'],
            ['Plan','Ask for a test on Monday. Keep Tuesday’s release conditional.', 'The team has a testing day and a condition for release.', 'The update still needs testing. Tuesday isn’t a promise.'],
            ['Sign-off','Thank people for their help and close.', 'The team knows you appreciate the testing work.', 'This is a demand for a quick answer. The brief asks for thanks.']
        ],
        meeting:[
            ['When can we test the fix?', 'Ask for a Monday test on a phone.', 'The tester now has both the day and the device.', 'That’s the release day. Tests are planned for Monday.', 'That test misses the device with the problem.'],
            ['What will we do if the date is still wrong?', 'Postpone release and check the date again.', 'You’ve described a sensible next step if the fix fails.', 'The release depends on a successful test.', 'Changing the venue does not solve a display problem.']
        ],
        outcome:'The team knows what to test on Monday and when it can publish the update.'
    },
    {
        id:'medical', title:'Healthcare', name:'A change of time', person:'pharmacy', role:'Clinic coordinator',
        description:'Move an appointment and confirm which time to use.',
        situation:'You can’t attend a Thursday appointment because of the festival rehearsal. Ask the clinic for Friday morning. You need to leave by eleven.',
        recipient:'Clinic reception', mission:'pharmacy', theme:'A visit to the pharmacy',
        words:['the pain','the appointment','the prescription','the fever','the treatment'],
        email:[
            ['Greeting','Greet reception politely without assuming you know the reader.', 'A neutral greeting works for a shared inbox.', 'This greeting assumes you are writing to a close friend.'],
            ['Reason','Explain that you cannot attend on Thursday.', 'The clinic can locate the day you want to change.', 'This confirms the appointment you need to move.'],
            ['Request','Ask for Friday morning.', 'The receptionist can check the right part of the schedule.', 'The proposed time is in the afternoon. You must leave by eleven.'],
            ['Sign-off','Thank the receptionist for helping.', 'A short thank-you closes the request.', 'This demands immediate action. The brief asks for a polite close.']
        ],
        meeting:[
            ['There is an opening on Friday at nine or at noon. Which would you like?', 'Choose the appointment before eleven.', 'Nine fits your schedule.', 'Noon is too late. You have to leave by eleven.', 'Thursday is the day of the rehearsal.'],
            ['Should I also keep the Thursday appointment?', 'Cancel Thursday and confirm the new time.', 'Both appointments have a clear status.', 'You cannot attend Thursday. Help reception release that time.', 'You’ve cancelled both appointments. You still need one on Friday.']
        ],
        outcome:'Reception has the correct time and knows to release the earlier slot.'
    },
    {
        id:'legal', title:'Legal services', name:'The contract draft', person:'apartment_viewing', role:'Venue manager',
        description:'Request the right version of a document before signing.',
        situation:'The draft contract for the festival hall names the wrong room. Ask for the main hall and a revised copy by Wednesday. Your team wants to read the new version before signing.',
        recipient:'Venue office', mission:'housing', theme:'A request for repairs',
        words:['the contract','the law','the lawyer','the court','to sign'],
        email:[
            ['Greeting','Open a formal message to the venue office.', 'A neutral opening suits this new contact.', 'That greeting assumes a close personal relationship.'],
            ['Correction','Identify the room that should appear in the contract.', 'The office knows which detail to change.', 'This says something is wrong but doesn’t identify the room.'],
            ['Request','Ask for a revised copy by Wednesday.', 'You’ve named the document and the deadline.', 'Friday is after your deadline.'],
            ['Sign-off','Close politely without approving the draft.', 'The request closes without committing to a signature.', 'This approves the current draft. It still names the wrong room.']
        ],
        meeting:[
            ['Which room should I put in the contract?', 'Confirm the main hall.', 'The office has the correct room.', 'The small room is the error you want to fix.', 'Asking about the price leaves the room unclear.'],
            ['Can you sign the contract now?', 'Ask to read the revised copy first.', 'The office knows what needs to happen before you can sign.', 'Signing now skips the review you promised your team.', 'You only need a correction. The event is still going ahead.']
        ],
        outcome:'The venue manager can send a revised copy for your team to read.'
    }
];
