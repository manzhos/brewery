
export interface QueueMessage {
    correlationId: string;
    action: 'CREATE' | 'UPDATE' | 'DELETE';
    data: Record<string, any>;
    timestamp: number;
}

export interface QueueConfig {
    queueName: string;
}

export abstract class QueueService<T> {
    protected isConnected: boolean = false;

    public abstract connect(): Promise<void>;
    public abstract publish(message: T): Promise<void>;
    public abstract subscribe(handler: (message: T) => Promise<void>): Promise<void>;
    public abstract disconnect(): Promise<void>;
}

export class qService<T> extends QueueService<T> {
  messages: T[] = []
  handlerMessage: (message: T) => Promise<void>
  isSending: boolean = false

  async connect(){
    this.isConnected = true
  }

  async disconnect(){
    this.isConnected = false
  }

  async publish(message:T){
    this.messages.push(message)
    if (!this.isSending) this.messageSend()
  }

  async subscribe(handler){
    this.handlerMessage = handler
  }

  async messageSend(){
    // if (this.messages?.length)
      // for (let i=0; i<this.messages.length; i++)
      //   this.handlerMessage(this.messages[i])
      this.isSending = true

      while(this.messages?.length){
        const resOf = this.handlerMessage(this.messages[0])
        if (resOf.status === 'success') this.messages.slice(0,1)
      }

      this.isSending = false

      // this.messages.map(message => this.handlerMessage(message))
  }
}