# A first step toward the Universal Ledger of Intelligence

*A contribution by [Shayan Salehi](https://github.com/shayansal),
30 December 2026.*

I was inspired by Shervin Pishevar's *Declaration of Intelligence
Independence*. Section VI calls for a Universal Ledger of Intelligence, and
this is a proposal for how a first version of it could be built.

> "Let no mind be condemned to rediscover what another mind has already
> learned."

I work on [Siontology](https://github.com/shayansal/Siontology), the
open-source project this proposal builds on, so please read it as coming
from someone with a stake in it. It is my reading of the Declaration, not a
statement by its author or its signatories.

## In short

Siontology already has a basic building block for the Ledger: signed
statements, kept in a log that can only grow. It is not the Ledger. It has
only run as a test network on one machine, and one organisation maintains
it. This page says what is there, what is missing, and which questions
software cannot answer.

## Where it stands against Section VI

| The Ledger should be | Siontology today | Still missing |
|---|---|---|
| A record of discoveries, failures and lessons of safety | Signed statements that nobody can quietly change | A shared format for each, above all for failures |
| Credited to those who did the work | Every statement has one provable author | Credit for everyone else involved |
| Free for all to read | Reading needs no account | A way to search it: today older entries are hard to find |
| Permanent | Nothing is deleted | A long-term archive, and someone with a reason to keep it |
| Held by many institutions and nations | Built for many operators | It has never run across separate machines |
| Controlled by no one power | Censorship can be seen by anyone who checks | Shared governance: today influence follows money staked |
| Watching no one | Private content can be sealed | A separation from payments, whose amounts are public |

## How it would work

**Three kinds of entry.** A *discovery* says what was found, how, and
within what limits. A *failure* says what was tried and what it rules out.
A *lesson of safety* says what went wrong, or nearly did, and what prevents
it. Each names everyone who contributed and the entries it builds on.

**No stamp that says "true".** A reader sees who recorded an entry, who
repeated the work and with what result, and who corrected it and why. Each
reader chooses whose word counts. Two readers may disagree, and each can
show why.

**Room to be wrong.** Section VII treats error as something to learn from.
Siontology lets authors put money behind what they say, which suits
business better than science. In a test, two findings shared one deposit,
and when one was ruled false the other fell with it, though nobody had
disputed it. A separate deposit for each finding fixed that in a second
test. In this proposal deposits are optional and never shared, and
correcting your own entry costs only a small fee, about a tenth of a cent
in the tests.

**Secrecy that has to justify itself.** Section IV allows dangerous
knowledge to be guarded, if the exception is public, reviewed and
temporary. An entry could state that something is being held back, why, who
reviews it, and when. The Ledger could not force a review. It could show
everyone that one is overdue.

**Nothing private.** Entries are public for good, so only their authors
enter them, and personal data stays out.

## How control would be shared

1. **Build the entries** and the tools to publish, confirm and correct them.
2. **Build a mirror:** a full copy anyone can run, check and search.
3. **Three independent institutions in at least two countries** each keep a
   full mirror of real entries.
4. **Those institutions help run the network itself.**
5. **Shared rules:** no single member can change them, and money alone does
   not decide who has a say.

None of these steps is built yet. The first three need new tools but no
change to Siontology's core rules. The last two need deeper engineering,
and the fifth needs agreement between people before any code.

## What software cannot do

It cannot make a statement true. It cannot yet tell one person with many
accounts from many people. It cannot stop an open tool from being misused.
And it cannot deliver the rights in Section III, such as an explanation of
a decision and an appeal to a human being. Those need law and conduct.

## Questions for the author and signatories

1. **Whose confirmations should count by default,** for a reader who has
   not chosen? This is the most important question here.
2. **Which three institutions** could keep the first mirrors?
3. **Who reviews what is held back,** with nothing to gain from the answer?
4. **How should the pledges to open what we build and to refuse the tyrant
   be kept together?** Open-source tools can be used by anyone, including
   the regimes the Declaration names.
5. **Under what licence** should entries be given, so that they stay common
   property and their authors stay credited?
6. **Who pays** for those who cannot afford to publish?

## The details

The full design, with the tests behind it, is in
[a proposal to Siontology](https://github.com/shayansal/Siontology/pull/17).
It is open for comment, and so is this page.
