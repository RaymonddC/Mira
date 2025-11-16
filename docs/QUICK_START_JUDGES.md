# Quick Start Guide for Judges
## AI Ticket Generator - Codegeist 2025

**Estimated Time**: 5 minutes to fully functional app

---

## Prerequisites (1 minute)

✅ **Atlassian Cloud Account** - Free developer account at https://developer.atlassian.com
✅ **Jira Cloud Site** - Free developer site (auto-created with account)
✅ **API Key** - One of the following:
   - OpenAI: https://platform.openai.com/api-keys (Free tier available)
   - Claude: https://console.anthropic.com/account/keys (Free trial available)

---

## Installation (3 minutes)

### Option A: Quick Install (If app is published)

1. Visit the installation link: `[PROVIDED_INSTALLATION_LINK]`
2. Click "Install" and select your Jira site
3. Set API key:
   ```bash
   forge variables set --encrypt OPENAI_API_KEY your_key_here
   ```
4. Done! Go to any Jira issue and look for "AI Ticket Generator" panel

### Option B: Manual Install (From source)

1. **Install Forge CLI** (if not already installed)
   ```bash
   npm install -g @forge/cli
   ```

2. **Clone and navigate to project**
   ```bash
   cd Mira
   npm install
   ```

3. **Login to Forge**
   ```bash
   forge login
   ```

4. **Set API Key** (choose one)
   ```bash
   # For OpenAI
   forge variables set --encrypt OPENAI_API_KEY your_openai_key_here

   # OR for Claude
   forge variables set --encrypt ANTHROPIC_API_KEY your_anthropic_key_here
   ```

5. **Deploy and Install**
   ```bash
   forge deploy
   forge install
   ```
   - Select your Jira site when prompted
   - Wait 30-60 seconds for installation to complete

---

## Testing (1 minute)

### Method 1: Issue Panel

1. Navigate to any Jira issue in your site
2. Look for **"AI Ticket Generator"** in the right sidebar
3. Click one of the sample buttons (e.g., "Meeting Notes")
4. Click "Generate Ticket with AI"
5. Wait 3-5 seconds
6. Review the generated ticket
7. Select project and issue type
8. Click "Create Jira Issue"
9. ✅ **Done!** View the created issue

### Method 2: Global Page

1. In Jira, click **"Apps"** in the top navigation
2. Select **"AI Ticket Generator"**
3. Follow steps 3-9 above

---

## What to Look For

### ✨ Key Features to Evaluate

**1. AI Quality** (30 seconds)
- Uses "Meeting Notes" sample
- Check if title is clear and concise
- Review acceptance criteria - are they actionable?
- Verify priority makes sense
- Check labels are relevant

**2. Multiple AI Providers** (30 seconds)
- Generate same input with OpenAI
- Switch to Claude provider
- Generate again
- Compare results

**3. User Experience** (30 seconds)
- Try "Chat Log" sample
- Notice the smooth flow: Input → Generate → Preview → Create
- Check loading states
- Verify error messages (try empty input)

**4. Flexibility** (1 minute)
- Try your own text (meeting notes, email, etc.)
- Test with different lengths (short vs long)
- Use different projects
- Try different issue types (Story, Task, Bug)

---

## Sample Test Cases

### Test Case 1: Meeting Notes → High Priority Task
**Input**: Use "Meeting Notes" sample
**Expected**:
- Title: Clear, action-oriented
- Priority: High (mentions "before next release")
- Type: Task
- Acceptance Criteria: 3-4 clear points
- Labels: performance, optimization

### Test Case 2: Chat Log → Bug
**Input**: Use "Chat Log" sample
**Expected**:
- Title: Mentions file upload issue
- Priority: High or Highest (blocking customers)
- Type: Bug
- Description: Includes root cause (nginx config)
- Quick turnaround expected

### Test Case 3: Email → Story
**Input**: Use "Email" sample
**Expected**:
- Title: Dark mode support
- Priority: Medium
- Type: Story
- Acceptance Criteria: 4+ detailed points
- Story Points: 5-8 range

### Test Case 4: Custom Input
**Input**: Paste your own text (try this):
```
Quick standup notes:
- Login page is broken on mobile devices
- Multiple users reporting they can't sign in
- Only affects iOS Safari
- Started happening after yesterday's deployment
- Need to fix ASAP, escalated by CEO
```

**Expected**:
- Title: About login/mobile issue
- Priority: Highest or High
- Type: Bug
- Urgency reflected in description
- Mobile/iOS mentioned

---

## Troubleshooting (30 seconds)

### Problem: "API key not configured" error
**Solution**:
```bash
forge variables list  # Check if key is set
forge variables set --encrypt OPENAI_API_KEY your_key_here
forge deploy  # Redeploy after setting
```

### Problem: App not showing in Jira
**Solution**:
1. Check installation: `forge install --list`
2. Reinstall if needed: `forge install --upgrade`
3. Refresh Jira page (hard refresh: Ctrl+Shift+R)

### Problem: "Failed to create issue"
**Solution**:
- Ensure you have permission to create issues in the project
- Try a different project
- Check issue type is available for that project

### Problem: Slow AI response
**Expected**: First request may take 5-10 seconds (cold start)
**Normal**: Subsequent requests should be 2-4 seconds

---

## Evaluation Checklist

Use this to quickly assess the app:

**Creativity** ⭐⭐⭐⭐⭐
- [ ] Novel use of AI for Jira
- [ ] Intuitive, zero-learning-curve UX
- [ ] Solves real pain point
- [ ] Multiple AI provider support

**Execution** ⭐⭐⭐⭐⭐
- [ ] All features work without bugs
- [ ] Clean, professional UI
- [ ] Good error handling
- [ ] Comprehensive documentation

**Impact** ⭐⭐⭐⭐⭐
- [ ] Clear time savings (80%+)
- [ ] Improves ticket quality
- [ ] Easy to adopt (5 min setup)
- [ ] Scales to any team size

---

## Time Savings Calculation

Try this experiment:

**Manual Method** (Baseline):
1. Start timer
2. Read the "Meeting Notes" sample
3. Create a Jira issue manually with:
   - Title
   - Description
   - Acceptance criteria (3-4 points)
   - Priority
   - Labels
4. Stop timer

**Typical result**: 5-8 minutes

**AI Method**:
1. Start timer
2. Click "Meeting Notes" sample
3. Click "Generate Ticket with AI"
4. Review (10 seconds)
5. Click "Create Jira Issue"
6. Stop timer

**Typical result**: 30-45 seconds

**Savings**: 85-90% time reduction ⚡

---

## Questions During Evaluation?

**Contact**: [Your Email]
**Response Time**: Within 2-4 hours during business hours
**Available For**:
- Live demo via video call
- Troubleshooting help
- Feature clarifications
- Technical deep-dive

---

## Additional Resources

📺 **Demo Video**: [Link to video]
📖 **Full Documentation**: See README.md
🏆 **Submission Details**: See CODEGEIST_SUBMISSION.md
💻 **Source Code**: [GitHub Repository]
📊 **Judging Criteria**: See JUDGING_CRITERIA.md

---

## After Testing

If you liked what you saw:

1. **Try with your own data** - Real meeting notes, actual chat logs
2. **Invite your team** - See how consistent quality improves collaboration
3. **Check the roadmap** - Future features in CODEGEIST_SUBMISSION.md
4. **Provide feedback** - What would make this even better?

---

## TL;DR - Absolute Minimum Test (2 minutes)

If you're really short on time:

1. Open any Jira issue
2. Find "AI Ticket Generator" in right panel
3. Click "Meeting Notes"
4. Click "Generate Ticket with AI"
5. Wait 5 seconds
6. Marvel at the generated ticket 🎉
7. Click "Create Jira Issue"
8. Done!

**You just created a fully-formed Jira ticket in 30 seconds that would have taken 5-10 minutes manually.**

That's the value proposition. ✨

---

Thank you for evaluating AI Ticket Generator! 🙏
