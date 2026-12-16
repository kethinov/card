const fs = require('fs')
const path = require('path')

async function build () {
  const chalkModule = await import('chalk')
  const chalk = chalkModule.default
  const boxenModule = await import('boxen')
  const boxen = boxenModule.default

  const options = {
    padding: 1,
    margin: 1,
    borderStyle: 'round'
  }

  const data = {
    name: chalk.red('              Eric Newport'),
    work: chalk.blue('Software Engineer'),
    mastodon: chalk.gray('https://mastodon.social/') + chalk.cyan('@kethinov'),
    twitter: chalk.gray('https://twitter.com/') + chalk.cyan('kethinov'),
    npm: chalk.gray('https://npmjs.com/') + chalk.cyan('~kethinov'),
    github: chalk.gray('https://github.com/') + chalk.cyan('kethinov'),
    linkedin: chalk.gray('https://linkedin.com/in/') + chalk.cyan('kethinov'),
    wellfound: chalk.gray('https://wellfound.com/u/') + chalk.cyan('kethinov'),
    resume: chalk.cyan('https://kethinov.net/resume'),
    web: chalk.cyan('https://kethinov.com'),
    npx: chalk.white('npx') + ' ' + chalk.white('kethinov'),
    labelWork: chalk.gray.bold('            '),
    labelMastodon: chalk.gray.bold('   Mastodon:'),
    labelTwitter: chalk.gray.bold('Twitter (X):'),
    labelnpm: chalk.gray.bold('        npm:'),
    labelGitHub: chalk.gray.bold('     GitHub:'),
    labelLinkedIn: chalk.gray.bold('   LinkedIn:'),
    labelWellfound: chalk.gray.bold('  Wellfound:'),
    labelResume: chalk.gray.bold('     Resume:'),
    labelWeb: chalk.gray.bold('        Web:'),
    labelCard: chalk.white('       Card:')
  }

  const newline = '\n'
  const heading = `${data.name}`
  const working = `${data.labelWork}  ${data.work}`
  const mastodoning = `${data.labelMastodon}  ${data.mastodon}`
  const twittering = `${data.labelTwitter}  ${data.twitter}`
  const npm = `${data.labelnpm}  ${data.npm}`
  const githubing = `${data.labelGitHub}  ${data.github}`
  const linkedining = `${data.labelLinkedIn}  ${data.linkedin}`
  const wellfoundng = `${data.labelWellfound}  ${data.wellfound}`
  const resumeing = `${data.labelResume}  ${data.resume}`
  const webing = `${data.labelWeb}  ${data.web}`
  const carding = `${data.labelCard}  ${data.npx}`

  const output = heading +
                  newline + newline +
                  working + newline + newline +
                  mastodoning + newline +
                  twittering + newline +
                  npm + newline +
                  githubing + newline +
                  linkedining + newline +
                  wellfoundng + newline +
                  resumeing + newline +
                  webing + newline + newline +
                  carding

  fs.writeFileSync(path.join(__dirname, 'bin/output'), chalk.green(boxen(output, options)))
}

build()
