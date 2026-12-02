# Plans

I would like to develop (automotive) large-scale enterprise system design processes that result in a SysMLv2 system model that is demonstrably ASPICE-compliant. (Of course, the various views of the system model would also support sequential steps and decision-making.)

## The main problem with system design in the automotive industry is as follows:

Models must be maintained in outdated modeling tools that are often not interoperable with one another, or only minimally so. As a result, the models are often redundant, since one analysis must be performed in one tool and another analysis in a different tool.

Regarding these tools:

- not everyone has access to them (for example, due to licensing fees),
- not everyone understands them (each uses a slightly different language, and there are many user-specific workarounds),
- no one likes them (they are outdated, slow, crash frequently, lack version control, and are not easily supported by AI)

As a result, system design engineers must also document the ideas and work of others, since those others cannot or will not use the tool.

This places such a documentation burden on system design engineers that, when they are doing their jobs well, they are inevitably unable to participate in ongoing decision-making discussions. In the long run, this results in documentation that is entirely retrospective, and the model exists only on paper—it is not actually used.

If we were to stop using these tools altogether, we would store the model in SysMLv2 files—which feature a version-controlled, clean API accessible to everyone—and make live views tailored to the processes available online; this alone would significantly reduce the burden on system designers.

Furthermore, by leveraging enterprise culture and other mandatory tools (team meeting transcripts/meeting minutes; daily Jira ticket comments; weekly updated Confluence pages), we could create agents that automatically monitor and

- alert system design engineers to decisions,
- track the progress of a feature or architecture,
- suggest changes to the model based on meetings and wiki pages,
- write preparatory summaries for participants based on the model, tailored to the meeting topic,
- identify feasibility issues based on the model,
- enable developers to propose ideas for system modifications,
- etc.

Then the model would suddenly take on a central supporting role during development and planning and would always contain the current, accurate information. And it would be easy to edit, understandable, and accessible to those for whom it is actually intended.

## Steps of my work:

**As a preliminary step,** I would compile a list of the tools used by automotive companies operating in Hungary to demonstrate the relevance of my work.

**Mapping**: I will compile a collection based on industrial experience, in which I will identify a set of processes where information was lacking for decision-making or effective progress. I will also specify what the missing information was and describe how I envision a view that could represent it. I will also make recommendations on the most practical way to make that information available to those involved in the process.

**The first step** would be to define a minimal system model that, in my opinion, is sufficient for most automotive industry participants—after all, we don’t want to store an unnecessary amount of data in the system model; let’s stick to what’s just enough.
I would like to define this methodology by identifying the views that must be generated from the model—for both users and auditors.

**The second step** is to define agents who are fully familiar with the modeling methodology and the relevant parts of the SysmlV2 API, and to run them in sample scenarios to test their capabilities.

**In the third step,** I would define how to deploy these agents, specify the data format they require, and explain how to generate that data using the most commonly used enterprise tools.
