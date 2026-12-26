// Runs the files in workflows/ as Copilot dynamic workflows. They were written for Claude Code's Workflow tool, whose
// functions (agent, parallel, pipeline, phase, log) exist in Copilot with small differences. This file bridges them.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const { defineWorkflow, joinSession } = await import('@github/copilot-sdk/extension').catch(() =>
  import('@microsoft/copilot-sdk/extension'),
)

const AsyncFunction = (async () => {}).constructor
const FOLDER = new URL('../../../workflows/', import.meta.url)
const NO_BUDGET = { total: null, spent: () => 0, remaining: () => Infinity }

async function load(file) {
  const source = await readFile(new URL(file, FOLDER), 'utf8')
  const { name, description, whenToUse, phases } = await new AsyncFunction(source.replace('export const meta =', 'return'))()
  const body = source.replace('export const meta =', 'const meta =')
  const script = new AsyncFunction('args', 'agent', 'parallel', 'pipeline', 'phase', 'log', 'budget', body)
  return defineWorkflow({
    meta: { name, description: `${description}. ${whenToUse}`, phases },
    run: async (ctx) => {
      const agent = await agentRunner(ctx, phases)
      const result = await script(ctx.args, agent, ctx.parallel, ctx.pipeline, ctx.phase, ctx.log, NO_BUDGET)
      return save(ctx, name, JSON.parse(JSON.stringify(result)))
    },
  })
}

async function agentRunner(ctx, phases) {
  const { agents } = await ctx.session.rpc.agent.list()
  const calls = new Map()
  const upcoming = new Set(phases.map(({ title }) => title))
  return (prompt, { label, phase, agentType, schema, model, effort } = {}) => {
    // Copilot has one current phase for the whole run, so report each phase once and never go back.
    if (upcoming.delete(phase)) ctx.phase(phase)
    // Copilot runs identical calls only once, so a repeated call gets a label of its own.
    const key = JSON.stringify([prompt, label, agentType])
    const count = (calls.get(key) ?? 0) + 1
    calls.set(key, count)
    const options = {
      label: count > 1 ? `${label} (${count})` : label,
      agent: agentType && findAgent(agents, agentType),
      schema,
      model,
      reasoningEffort: effort,
    }
    return ctx.agent(prompt, Object.fromEntries(Object.entries(options).filter(([, value]) => value !== undefined)))
  }
}

function findAgent(agents, type) {
  const name = type.split(':').pop()
  const match =
    agents.find(({ id }) => id === type) ??
    agents.find((agent) => agent.source === 'plugin' && (agent.id === name || agent.name === name))
  if (!match) throw new Error(`The agent ${type} is not available in this session.`)
  return match.id
}

// The result can be too long to pass through the chat, so it is also written to a file.
async function save(ctx, name, result) {
  const { workingDirectory } = await ctx.session.rpc.metadata.snapshot()
  const system = /^\w[\w.-]*$/.test(ctx.args.system ?? '') ? ctx.args.system : ''
  const folder = join(workingDirectory, 'analysis', system)
  await mkdir(folder, { recursive: true })
  const file = join(folder, `${name}.result.json`)
  await writeFile(file, JSON.stringify(result, null, 1))
  ctx.log(`Full result: ${file}`)
  return result
}

const files = (await readdir(FOLDER)).filter((file) => file.endsWith('.js'))
await joinSession({ workflows: await Promise.all(files.map(load)) })
